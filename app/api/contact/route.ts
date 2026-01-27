import nodemailer from 'nodemailer';

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  role?: string;     // можно как "должность"
  subject?: string;  // тема запроса
  message?: string;  // текст сообщения/запроса
  source?: string;   // откуда форма (contacts/about/request)
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = String(body?.name ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const company = String(body?.company ?? '').trim();
    const role = String(body?.role ?? '').trim();
    const subjectInput = String(body?.subject ?? '').trim();
    const message = String(body?.message ?? '').trim();
    const source = String(body?.source ?? '').trim();

    // Минимальные требования: имя + (телефон или email)
    if (!name || (!phone && !email)) {
      return new Response(JSON.stringify({ ok: false, error: 'name and phone/email required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER!,
        pass: process.env.SMTP_PASS!,
      },
    });

    const subject = `Новый запрос с сайта — ${name}${subjectInput ? ` — ${subjectInput}` : ''}`;

    const text =
`Новый запрос с сайта
Источник: ${source || '—'}

Имя: ${name}
Телефон: ${phone || '—'}
Email: ${email || '—'}
Компания: ${company || '—'}
Роль/должность: ${role || '—'}
Тема: ${subjectInput || '—'}

Сообщение:
${message || '—'}
`;

    const html = `
      <div style="font-family: ui-sans-serif, system-ui; line-height: 1.5;">
        <h2 style="margin: 0 0 12px;">Новый запрос с сайта</h2>

        <div style="margin: 0 0 10px; color:#64748b;">
          <b>Источник:</b> ${esc(source || '—')}
        </div>

        <table style="border-collapse: collapse; width:100%; max-width:680px;">
          ${row('Имя', name)}
          ${row('Телефон', phone || '—')}
          ${row('Email', email || '—')}
          ${row('Компания', company || '—')}
          ${row('Роль/должность', role || '—')}
          ${row('Тема', subjectInput || '—')}
        </table>

        <div style="margin-top: 14px;">
          <div style="font-weight: 700; margin-bottom: 6px;">Сообщение</div>
          <div style="white-space: pre-wrap; background:#f8fafc; border:1px solid #e2e8f0; padding:12px; border-radius:12px;">
            ${esc(message || '—')}
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER!,
      to: process.env.MAIL_TO || process.env.SMTP_USER!,
      subject,
      text,
      html,
      replyTo: email || undefined, // удобно: Reply в почте сразу клиенту
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e: any) {
    console.error('MAIL ERROR:', e);
    return new Response(JSON.stringify({ ok: false, error: e?.message ?? 'mail failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

function esc(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:8px 10px; border:1px solid #e2e8f0; background:#f8fafc; width: 180px;"><b>${esc(label)}</b></td>
      <td style="padding:8px 10px; border:1px solid #e2e8f0;">${esc(value)}</td>
    </tr>
  `;
}
