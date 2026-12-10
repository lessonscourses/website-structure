import { PRIVACY_URL, TERMS_URL } from '@/data/links';

const Arr = () => <svg className="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// Invitation request for a conference. Same fields and handler as the Legends10 dinner form
// (lib/site.js: [data-form="invite"] -> track('application_submitted')).
export default function InviteForm({ event, cta = 'Request an invitation', phone = '+1 ...', roles = null }) {
  return (
    <>
      <form className="af" data-form="invite" data-event={event}>
        <input type="hidden" name="dinner" value={event} /><input type="hidden" name="looking_for" defaultValue="" />
        <label className="af-field"><span>Full name</span><input name="name" required placeholder="Your full name" autoComplete="name" /></label>
        <div className="af-row">
          <label className="af-field"><span>Email</span><input name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label>
          <label className="af-field"><span>WhatsApp</span><input name="phone" type="tel" required placeholder={phone} autoComplete="tel" /></label>
        </div>
        <label className="af-field"><span>LinkedIn <em>(optional)</em></span><input name="linkedin" placeholder="linkedin.com/in/..." /></label>
        {roles && (
          <div className="cfx-roles"><span>I’d like to</span>
            {roles.map((r, i) => <label key={r}><input type="radio" name="role" value={r} defaultChecked={i === 0} /><b>{r}</b></label>)}
          </div>
        )}
        <label className="af-check"><input type="checkbox" name="investor" required /><span>I confirm I’m an <b>investor</b>: I invest my own capital or on behalf of a family office, fund or institution.</span></label>
        <label className="af-check"><input type="checkbox" name="consent" /><span>Legends may call, text or WhatsApp me about this request, for example to confirm my seat. Calls may be recorded. <em>(optional)</em></span></label>
        <button className="btn gold big" type="submit">{cta} <Arr /></button>
        <p className="af-legal"><b>Submission does not guarantee a seat.</b> By submitting, you agree to our <a href={TERMS_URL}>Terms</a> and <a href={PRIVACY_URL}>Privacy</a>.</p>
      </form>
      <div className="inv-done" hidden><h3>Request received</h3><p>We review every request personally and will be in touch to confirm your seat.</p></div>
    </>
  );
}
