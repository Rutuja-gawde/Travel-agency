import Icon from "./Icon";

const ITEMS = [
  ["shield", "Safe Travel", "Your comfort and safety come first."],
  ["car", "Ertiga with A/C", "A comfortable 7-seater for your family or group."],
  ["route", "Custom Trips", "Routes planned around your needs."],
  ["handshake", "Owner-Driven", "Your trip is driven by the owner personally."],
];
export default function Features() {
  return (
    <div className="feat rv">
      {ITEMS.map(([i, h, p]) => <div key={h}><span className="ic"><Icon name={i} /></span><h3>{h}</h3><p>{p}</p></div>)}
    </div>
  );
}
