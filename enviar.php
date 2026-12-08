<?php
/* =========================================================
   FF Investimob – envio dos formulários do site por e-mail
   ---------------------------------------------------------
   Recebe os formulários (contato, lista VIP, anuncie, interesse
   em imóvel), envia para o e-mail abaixo e guarda uma cópia em
   leads/leads.csv (pasta protegida, não abre pelo navegador).
   Responde em JSON: {"ok":true} ou {"ok":false,"erro":"..."}.
   ========================================================= */

// ---------- Configuração ----------
const EMAIL_DESTINO   = 'fernandoconsultoriaimoveis@gmail.com';
// Remetente: precisa ser um endereço do próprio domínio para o e-mail
// não ser recusado ou cair no spam. Crie esta caixa no hPanel da Hostinger
// (E-mails > Contas de e-mail) ou troque pelo endereço que você já tem.
const EMAIL_REMETENTE = 'contato@fernandofernandesinvestimob.com';
const NOME_REMETENTE  = 'Site FF Investimob';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder($ok, $erro = '') {
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'erro' => $erro], JSON_UNESCAPED_UNICODE);
    exit;
}
function campo($nome, $max = 300) {
    $v = isset($_POST[$nome]) ? (string) $_POST[$nome] : '';
    $v = trim(str_replace(["\r\n", "\r"], "\n", $v));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v);
    return mb_substr($v, 0, $max, 'UTF-8');
}
function linha($v) { return trim(preg_replace('/[\r\n]+/', ' ', $v)); } // sem quebra (cabeçalhos/assunto)

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    responder(false, 'Método não permitido.');
}

// ---------- Anti-spam ----------
// Campo escondido preenchido ou envio rápido demais = robô. Responde "ok" sem enviar.
if (campo('website') !== '') responder(true);
$tempo = (int) campo('tempo_ms', 12);
if ($tempo > 0 && $tempo < 2500) responder(true);

// ---------- Dados ----------
$nome     = linha(campo('nome', 120));
$telefone = linha(campo('telefone', 30));
$email    = linha(campo('email', 160));
$digitos  = preg_replace('/\D/', '', $telefone);

if (mb_strlen($nome) < 2 || strlen($digitos) < 10) responder(false, 'Preencha seu nome e um WhatsApp válido.');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) responder(false, 'Confira o e-mail informado.');
if (isset($_POST['lgpd']) === false && in_array(campo('origem', 40), ['form-contato', 'form-contato-pg', 'form-vip', 'form-anuncie', 'form-interesse'], true)) {
    responder(false, 'É preciso aceitar a Política de Privacidade.');
}

// Limite simples: no máximo 5 envios por IP a cada 10 minutos
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$dirTmp = sys_get_temp_dir() . '/ff_envios';
if (!is_dir($dirTmp)) @mkdir($dirTmp, 0700, true);
$arqIp = $dirTmp . '/' . hash('sha256', $ip);
$envios = array_filter(array_map('intval', @file($arqIp, FILE_IGNORE_NEW_LINES) ?: []), function ($t) { return $t > time() - 600; });
if (count($envios) >= 5) responder(false, 'Muitos envios em pouco tempo. Tente novamente em alguns minutos.');
$envios[] = time();
@file_put_contents($arqIp, implode("\n", $envios), LOCK_EX);

$ORIGENS = [
    'form-contato'    => 'Contato (página inicial)',
    'form-contato-pg' => 'Página de contato',
    'form-vip'        => 'Lista VIP de lançamentos',
    'form-anuncie'    => 'Anuncie seu imóvel',
    'form-interesse'  => 'Interesse em imóvel',
];
$origem = campo('origem', 40);
$origemTxt = $ORIGENS[$origem] ?? 'Site';

$ROTULOS = [
    'ref' => 'Imóvel (Ref.)', 'interesse' => 'Interesse', 'tipo' => 'Tipo de imóvel', 'categoria' => 'Categoria',
    'bairro' => 'Bairro', 'quartos' => 'Quartos', 'area' => 'Área (m²)', 'valor' => 'Valor', 'preco' => 'Faixa de preço',
    'finalidade' => 'Finalidade', 'situacao' => 'Situação', 'mensagem' => 'Mensagem',
];
$extras = [];
foreach ($ROTULOS as $k => $rot) {
    $v = campo($k, $k === 'mensagem' ? 3000 : 200);
    if ($v !== '') $extras[$rot] = $v;
}
$pagina = linha(campo('pagina', 300));
$dataHora = (new DateTime('now', new DateTimeZone('America/Sao_Paulo')))->format('d/m/Y H:i');
$wpp = 'https://wa.me/55' . ltrim(preg_replace('/^55(?=\d{10,11}$)/', '', $digitos), '0');

// ---------- E-mail ----------
$h = function ($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); };
$linhasTxt = ["Nome: $nome", "WhatsApp: $telefone ($wpp)"];
if ($email !== '') $linhasTxt[] = "E-mail: $email";
foreach ($extras as $rot => $v) $linhasTxt[] = "$rot: $v";
$linhasTxt[] = "Formulário: $origemTxt";
if ($pagina !== '') $linhasTxt[] = "Página: https://www.fernandofernandesinvestimob.com$pagina";
$linhasTxt[] = "Recebido em: $dataHora";
$texto = "Novo contato pelo site\n\n" . implode("\n", $linhasTxt) . "\n";

$tabela = '';
$tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">Nome</td><td style="padding:6px 0"><strong>' . $h($nome) . '</strong></td></tr>';
$tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">WhatsApp</td><td style="padding:6px 0"><a href="' . $h($wpp) . '">' . $h($telefone) . '</a></td></tr>';
if ($email !== '') $tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">E-mail</td><td style="padding:6px 0"><a href="mailto:' . $h($email) . '">' . $h($email) . '</a></td></tr>';
foreach ($extras as $rot => $v) $tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">' . $h($rot) . '</td><td style="padding:6px 0">' . nl2br($h($v)) . '</td></tr>';
$tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">Formulário</td><td style="padding:6px 0">' . $h($origemTxt) . '</td></tr>';
if ($pagina !== '') $tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">Página</td><td style="padding:6px 0">' . $h($pagina) . '</td></tr>';
$tabela .= '<tr><td style="padding:6px 12px 6px 0;color:#666">Recebido em</td><td style="padding:6px 0">' . $h($dataHora) . '</td></tr>';
$html = '<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;font-size:15px;color:#111">'
      . '<h2 style="margin:0 0 14px">Novo contato pelo site</h2><table cellspacing="0" cellpadding="0">' . $tabela . '</table>'
      . '<p style="margin-top:20px"><a href="' . $h($wpp) . '" style="background:#25D366;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Responder no WhatsApp</a></p>'
      . '</body></html>';

$assunto = 'Novo contato pelo site: ' . $nome . ' (' . $origemTxt . ')' . (isset($extras['Imóvel (Ref.)']) ? ' Ref. ' . $extras['Imóvel (Ref.)'] : '');
$assunto = '=?UTF-8?B?' . base64_encode(linha($assunto)) . '?=';

$limite = 'ff_' . bin2hex(random_bytes(12));
$cab  = 'From: =?UTF-8?B?' . base64_encode(NOME_REMETENTE) . '?= <' . EMAIL_REMETENTE . ">\r\n";
if ($email !== '') $cab .= 'Reply-To: ' . $email . "\r\n";
$cab .= "MIME-Version: 1.0\r\n";
$cab .= 'Content-Type: multipart/alternative; boundary="' . $limite . "\"\r\n";
$corpo  = "--$limite\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($texto)) . "\r\n";
$corpo .= "--$limite\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n";
$corpo .= "--$limite--\r\n";

// ---------- Cópia de segurança (leads/leads.csv) ----------
$dirLeads = __DIR__ . '/leads';
if (!is_dir($dirLeads)) @mkdir($dirLeads, 0750, true);
if (!file_exists($dirLeads . '/.htaccess')) @file_put_contents($dirLeads . '/.htaccess', "Require all denied\nDeny from all\n");
$novoArq = !file_exists($dirLeads . '/leads.csv');
if ($fp = @fopen($dirLeads . '/leads.csv', 'a')) {
    flock($fp, LOCK_EX);
    if ($novoArq) fputcsv($fp, ['data', 'formulario', 'nome', 'whatsapp', 'email', 'detalhes', 'pagina']);
    $det = [];
    foreach ($extras as $rot => $v) $det[] = "$rot: " . linha($v);
    // Evita que planilhas interpretem o conteúdo como fórmula
    $csv = array_map(function ($v) { return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v; },
        [$dataHora, $origemTxt, $nome, $telefone, $email, implode(' | ', $det), $pagina]);
    fputcsv($fp, $csv);
    flock($fp, LOCK_UN);
    fclose($fp);
}

$enviado = @mail(EMAIL_DESTINO, $assunto, $corpo, $cab, '-f' . EMAIL_REMETENTE);
if (!$enviado) {
    error_log('enviar.php: falha no mail() para ' . EMAIL_DESTINO);
    responder(false, 'Não foi possível enviar agora.');
}
responder(true);
