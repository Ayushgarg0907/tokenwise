import WorkloadForm from "@/components/WorkloadForm";

export default function Home() {
  return (
    <>
      <h1>Find out how much of your LLM bill you can cut</h1>
      <p className="lead">
        Describe your workload in plain English or fill in the form. In seconds you get a cost breakdown, cheaper model options and
        the pricing levers you are missing. No login.
      </p>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
        This tool compares API pricing. Chat subscriptions such as Claude Pro or ChatGPT Plus are not covered.
      </p>
      <WorkloadForm />
    </>
  );
}
