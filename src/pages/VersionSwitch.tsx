import { Icon } from "../components/Icon";
import { v1Url, v2Url } from "../data/platforms";
import { Reveal } from "../components/Reveal";

const cards = {
  home: { href: "/", state: "", dot: "dp", label: "V3 · 开发中", title: "个人 AI Agent" },
  v2: { href: v2Url, state: "live", dot: "dv", label: "V2.0 · 现行可用", title: "多模型 AI 聊天" },
  v1: { href: v1Url, state: "arch", dot: "da", label: "V1.0 · 已归档", title: "历史版本" },
};
export function VersionSwitch({ page }: { page: "v1" | "v2" }) {
  const links = page === "v2" ? [cards.home, cards.v1] : [cards.v2, cards.home];
  return (
    <section className="sec vsec" aria-label="其他版本">
      <Reveal className="wrap vnav">
        {links.map((card) => (
          <a className="card vcard" key={card.href} href={card.href}>
            <div>
              <span className={"state " + card.state}>
                <i className={card.dot} />
                {card.label}
              </span>
              <h3>{card.title}</h3>
            </div>
            <span className="go">
              <Icon name="go" />
            </span>
          </a>
        ))}
      </Reveal>
    </section>
  );
}
