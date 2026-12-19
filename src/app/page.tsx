import WorkloadForm from "@/components/WorkloadForm";

const ISSUES_URL = "https://github.com/Ayushgarg0907/tokenwise/issues";

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is my data stored?",
    a: (
      <>
        <p>Only what you choose to give us.</p>
        <ul>
          <li>
            <strong>The report link</strong> contains your workload numbers (line names, models, volumes). It does not contain your email or
            company. Anyone with the link can open the report, so do not put anything secret in a line name.
          </li>
          <li>
            <strong>The plain-English box:</strong> your text is sent to Google&apos;s Gemini API (free tier) to turn it into form fields. We
            do not save that text in our database. Google&apos;s free-tier terms say submitted content may be used to improve their
            products, so do not paste secrets or company names. Input is limited to 1,500 characters.
          </li>
          <li>
            <strong>The email form</strong> (optional, after you see results): your email, and company, role and monthly spend band if you
            fill them in, are stored together with the report id so we can send you the report link. To have your entry deleted,{" "}
            {process.env.NEXT_PUBLIC_CONTACT_EMAIL ? (
              <>
                write to <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</a>.
              </>
            ) : (
              <>
                <a href={ISSUES_URL}>open an issue on the project&apos;s GitHub page</a> (do not put your email in the public issue; say
                that you want a deletion and we will reply with a private way to confirm).
              </>
            )}
          </li>
        </ul>
      </>
    ),
  },
  {
    q: "How accurate is this?",
    a: (
      <p>
        It is an estimate, not a quote. It uses public list prices, which can change. Three assumptions are built in: 90% of cacheable
        tokens hit the cache, a cheaper &quot;easy request&quot; model can take 30% to 50% of traffic when routing applies, and a flat 20%
        committed-capacity discount. If you leave a field empty, the AI intake guesses it and marks it &quot;inferred&quot;, and you
        should check those. The tool cannot test model quality on your data, so run your own evals before you switch.
      </p>
    ),
  },
  {
    q: "Do I need an account?",
    a: <p>No. There is no login. You only give an email if you want the report sent to you.</p>,
  },
  {
    q: "Which providers are covered?",
    a: <p>OpenAI, Anthropic, Google, Mistral, DeepSeek and Groq. Chat subscriptions are not covered.</p>,
  },
  {
    q: "Why is it free, and who is Meterline?",
    a: (
      <p>
        The tool is free. Meterline (a fictional company for this project) helps teams with large LLM bills. When the tool finds more than
        $1,000 a month in savings, it mentions Meterline. When it finds under $50 a month, it says so honestly and offers a price-drop
        alert instead of a sales pitch.
      </p>
    ),
  },
];

const MOCK_QUOTES = [
  { quote: "I did not know the same model was cheaper on a different provider for my exact task.", who: "engineering lead, seed-stage startup" },
  { quote: "The caching line alone was worth the two minutes.", who: "backend developer" },
  { quote: "It told me my setup was already fine. That is why I trust the other numbers.", who: "founder, small team" },
];

export default function Home() {
  return (
    <>
      <h1>How much of your LLM bill can you cut?</h1>
      <p className="lead">
        Describe your workload in plain English. Get a cost breakdown, cheaper model options and missing savings levers in seconds. No
        login.
      </p>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
        This tool compares API pricing. Chat subscriptions such as Claude Pro or ChatGPT Plus are not covered.
      </p>
      <WorkloadForm />

      <section aria-labelledby="proof-h" style={{ marginTop: 40 }}>
        <h2 id="proof-h">What people might say</h2>
        <p className="msg">
          <strong>Mock examples, not real customers.</strong> These are placeholders written for this page.
        </p>
        <div className="grid">
          {MOCK_QUOTES.map((m) => (
            <figure className="card" key={m.quote} style={{ margin: 0 }}>
              <blockquote style={{ margin: 0 }}>&ldquo;{m.quote}&rdquo;</blockquote>
              <figcaption style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: 8 }}>Mock: {m.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-h" style={{ marginTop: 40 }}>
        <h2 id="faq-h">Questions</h2>
        {FAQ.map((f) => (
          <details className="card" key={f.q}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>{f.q}</summary>
            <div style={{ color: "var(--muted)", marginTop: 8 }}>{f.a}</div>
          </details>
        ))}
      </section>
    </>
  );
}
