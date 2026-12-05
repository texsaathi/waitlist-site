export type SignupPayload = {
  name: string;
  whatsapp: string;
  deals: string[];
  lang: string;
  source: string;
  ref: string;
};

export type SignupResult = { code: string; position?: number };

const localCode = () => 'TEX' + Math.floor(100 + Math.random() * 900);

/** Sends the signup to a Google Apps Script web app (see apps-script/Code.gs). */
export async function submitSignup(p: SignupPayload): Promise<SignupResult> {
  const endpoint = process.env.NEXT_PUBLIC_SHEET_ENDPOINT;
  if (!endpoint) return { code: localCode() };
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      // text/plain avoids a CORS preflight, which Apps Script does not answer
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...p, timestamp: new Date().toISOString() }),
    });
    const j = await res.json();
    if (j && j.ok) return { code: j.code, position: j.position };
  } catch {
    /* fall through: show a local code so the visitor is never blocked */
  }
  return { code: localCode() };
}
