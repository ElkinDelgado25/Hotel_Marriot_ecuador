import { agents } from "../../data/agents";
import AgentCard from "./AgentCard";
import "./Agents.css";

export default function Agents() {
  return (
    <section
      className="container"
      id="agentes"
      aria-labelledby="agentes-title"
    >
      <div className="section-header">
        <div>
          <span className="section-kicker">Equipo senior</span>
          <h2 id="agentes-title">Agentes con criterio patrimonial</h2>
        </div>
        <p>
          Especialistas que combinan negociación, lectura de mercado y una red
          privada de propietarios.
        </p>
      </div>

      <div className="agents-grid">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </section>
  );
}
