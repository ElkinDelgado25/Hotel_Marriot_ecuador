import type { Agent } from "../../data/agents";

type AgentCardProps = {
  agent: Agent;
};

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <article className="agent-card glass">
      <div className="agent-photo">
        <img src={agent.photo} alt={agent.photoAlt} />
      </div>
      <h3>{agent.name}</h3>
      <div className="agent-role">{agent.role}</div>
      <p>{agent.bio}</p>
      <div className="agent-meta">
        {agent.meta.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}
