import CopyButton from "@/components/CopyButton";

export default function ClaudePromptCard({
  tag,
  title,
  why,
  prompt,
}: {
  tag: string;
  title: string;
  why: string;
  prompt: string;
}) {
  return (
    <div className="pc">
      <span className="tg">{tag}</span>
      <h4>{title}</h4>
      <p className="why">{why}</p>
      <div className="pt">{prompt}</div>
      <div className="bt">
        <CopyButton text={prompt} />
      </div>
    </div>
  );
}
