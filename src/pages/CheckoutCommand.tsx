import { CopyButton } from "../components/CopyButton";
export function CheckoutCommand({ revision }: { revision: string }) {
  const value = "git checkout " + revision;
  return (
    <div className="cmd">
      <code>
        <span className="tp" aria-hidden="true">
          ${" "}
        </span>
        git checkout <b className="ts">{revision}</b>
      </code>
      <CopyButton value={value} label={"复制 " + value} />
    </div>
  );
}
