import { NextRequest, NextResponse } from 'next/server';
import { sendMail } from '@/lib/mailer';
import { estimateValue, insertLead, sanitizeLinkSlug } from '@/lib/leads-db';
import { pruefeFormular } from '@/lib/formSchutz';

type Plan = 'starter' | 'studio' | 'pro';

const PLAN_INFO: Record<Plan, { label: string; price: string; cadence: string }> = {
  starter: { label: 'Startup-Paket', price: '99 €/Monat', cadence: '1 Scan pro Monat · 1 Contributor' },
  studio: { label: 'Studio', price: '199 €/Monat', cadence: 'Wöchentlicher Bericht · 1 Repo · unbegrenzte Contributoren' },
  pro: { label: 'Pro+', price: '449 €/Monat', cadence: 'Wöchentlicher Bericht · mehrere Repos · quartalsweise Voll-Pentest' },
};

function isPlan(v: unknown): v is Plan {
  return v === 'starter' || v === 'studio' || v === 'pro';
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plan, email, name, company, githubOrg, phone, source } = body as {
      plan?: string;
      email?: string;
      name?: string;
      company?: string;
      githubOrg?: string;
      phone?: string;
      source?: { label?: string } | null;
    };

    // Abwehr vor jeder Speicherung und jedem Mailversand. Harte Abweisung
    // heisst: nichts gespeichert, nichts verschickt. Die Antwort nennt den
    // Grund bewusst nicht - wer ihn kennt, umgeht ihn beim naechsten Versuch.
    const schutz = await pruefeFormular(request, body as Record<string, unknown>);
    if (!schutz.erlaubt) {
      console.warn('[get-started] abgewiesen:', schutz.grund);
      return NextResponse.json({ error: 'Anfrage konnte nicht verarbeitet werden.' }, { status: 400 });
    }

    if (!isPlan(plan)) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
    }
    if (!name && !company) {
      return NextResponse.json({ error: 'Name or company required' }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY || !process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      console.error('Resend API key or admin email missing.');
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
    const info = PLAN_INFO[plan];

    // Persist lead – awaited, weil fire-and-forget auf kalten Serverless-
    // Instanzen verloren geht; insertLead wirft nie.
    await insertLead({
      source: 'get-started',
      tag: schutz.verdacht ? 'verdacht-bot' : undefined,
      name: name || null,
      company: company || null,
      email,
      phone: phone || null,
      service: info.label,
      estValue: estimateValue('get-started', plan),
      sourcePage: request.headers.get('referer'),
      linkSlug: sanitizeLinkSlug(request.cookies.get('sodu_attr')?.value),
      trafficLabel: typeof source?.label === 'string' ? source.label.slice(0, 120) : null,
      payload: { plan, email, name, company, githubOrg, phone, source },
    });

    const eEmail = escapeHtml(email);
    const eName = escapeHtml(name || '');
    const eCompany = escapeHtml(company || '');
    const eOrg = escapeHtml(githubOrg || '');
    const ePhone = escapeHtml(phone || '');
    const ePlanLabel = escapeHtml(info.label);
    const ePlanPrice = escapeHtml(info.price);
    const ePlanCadence = escapeHtml(info.cadence);

    const adminRes = await sendMail({
      to: adminEmail,
      replyTo: email,
      subject: `🚀 Neue ${info.label}-Anfrage · ${name || company || email}`,
      html: `
        <!DOCTYPE html>
        <html><head><meta charset="UTF-8"></head>
        <body style="margin:0;padding:0;font-family:'Segoe UI',Arial,sans-serif;background:#0A0A0B;">
          <div style="max-width:680px;margin:30px auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.18);">
            <div style="background:linear-gradient(135deg,#0A0A0B 0%,#FF3B30 100%);padding:36px 32px;">
              <div style="color:#fff;font-size:11px;letter-spacing:.22em;text-transform:uppercase;opacity:.7;">Sodu /AuditAI · ${ePlanLabel}</div>
              <h1 style="color:#fff;margin:8px 0 0;font-size:26px;font-weight:600;">Neue ${ePlanLabel}-Anfrage</h1>
              <p style="color:rgba(255,255,255,.75);margin:6px 0 0;font-size:14px;">${ePlanPrice} · ${ePlanCadence}</p>
            </div>
            <div style="padding:32px;">
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:10px 0;color:#6B7280;font-size:13px;width:170px;">E-Mail</td><td style="padding:10px 0;color:#0A0A0B;font-size:14px;"><a href="mailto:${eEmail}" style="color:#FF3B30;text-decoration:none;">${eEmail}</a></td></tr>
                ${eName ? `<tr><td style="padding:10px 0;color:#6B7280;font-size:13px;">Name</td><td style="padding:10px 0;color:#0A0A0B;font-size:14px;">${eName}</td></tr>` : ''}
                ${eCompany ? `<tr><td style="padding:10px 0;color:#6B7280;font-size:13px;">Firma</td><td style="padding:10px 0;color:#0A0A0B;font-size:14px;">${eCompany}</td></tr>` : ''}
                ${eOrg ? `<tr><td style="padding:10px 0;color:#6B7280;font-size:13px;">GitHub-Org</td><td style="padding:10px 0;color:#0A0A0B;font-size:14px;">${eOrg}</td></tr>` : ''}
                ${ePhone ? `<tr><td style="padding:10px 0;color:#6B7280;font-size:13px;">Telefon</td><td style="padding:10px 0;color:#0A0A0B;font-size:14px;">${ePhone}</td></tr>` : ''}
              </table>
            </div>
            <div style="background:#FAFAFA;padding:20px 32px;border-top:1px solid #eee;color:#6B7280;font-size:12px;">sodusecure.com · ${ePlanLabel}-Plan</div>
          </div>
        </body></html>
      `,
    });
    if (!adminRes.ok) {
      console.error('[get-started] Admin mail failed:', adminRes.error);
      return NextResponse.json({ error: 'Internal error', details: adminRes.error }, { status: 502 });
    }

    // KEINE automatische Bestaetigung an die eingetragene Adresse.
    //
    // Hier ging die Mail bisher raus, und genau das war der Schaden beim
    // Bot-Ansturm vom 11.12.2026: Jede abgegriffene Firmenadresse bekam von
    // uns eine Bestaetigung fuer eine Anfrage, die es nie gab. Unverlangte
    // Werbung aus der eigenen Domain kostet die Absenderreputation, und ohne
    // die kommen auch die Angebots- und Zertifikatsmails nicht mehr an.
    //
    // Die interne Benachrichtigung oben bleibt - wer sich wirklich gemeldet
    // hat, bekommt eine Antwort von Hand. Bei einer Handvoll Anfragen am Tag
    // ist das kein Mehraufwand, der die Reputation aufwiegt.


    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('get-started route error', err);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
