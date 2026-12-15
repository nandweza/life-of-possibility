import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAppState } from "../AppState.jsx";
import { Icon } from "../components/ui.jsx";
import { Art, Person } from "./art.jsx";
import Shell, { CallButton, Listen, Tick } from "./Shell.jsx";
import { cards, dialogues, town } from "./stops.js";

export function TownPage() {
  const { j, journey } = useAppState();
  const current = journey.path.find((id) => !journey.done.includes(id));
  return (
    <Shell title={j.ui.town}>
      <div className="page-head"><h1>{j.ui.town}</h1><p>{j.ui.townHelp}</p></div>
      <ul className="town">
        {town.map(([pic, id]) => (
          <li key={id}>
            <Link to={`/learn/${id}`}>
              {journey.done.includes(id) && <Tick />}
              {id === current && <Person who={journey.who} className="town-walker" />}
              <Art name={pic} /><span>{j.stops[id][0]}{id === current && <small>{j.ui.you}</small>}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function TalkPage() {
  const { j, language } = useAppState();
  const [open, setOpen] = useState(null);
  const [card, setCard] = useState(0);
  const dialog = useRef(null);
  const dialogue = dialogues.find((d) => d.id === open);
  if (dialogue) return <Conversation dialogue={dialogue} close={() => setOpen(null)} />;

  return (
    <Shell title={j.ui.talk} focusKey="talk">
      <div className="page-head"><h1>{j.ui.cardsTitle}</h1><p>{j.ui.cardsHelp}</p></div>
      <div className="tiles">
        {cards.map((c, i) => (
          <button key={c.en} className="tile" onClick={() => { setCard(i); dialog.current.showModal(); }}>
            <Art name={c.pic} /><span>{j.cards[i]}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="show-card" aria-labelledby="card-text">
        <Art name={cards[card].pic} />
        <p id="card-text" lang="en" dir="ltr" className="show-card-text">{cards[card].en}</p>
        {card === 0 && language !== "en" && (
          <p lang="en" dir="ltr" className="show-card-lang">I speak: {languageNames[language]}</p>
        )}
        {language !== "en" && <p className="show-card-own">{j.cards[card]}</p>}
        <div className="row">
          <Listen text={cards[card].en} lang="en" />
          <button className="big-button is-plain" onClick={() => dialog.current.close()}>{j.ui.close}</button>
        </div>
      </dialog>

      <div className="page-head"><h2>{j.ui.practice}</h2></div>
      <div className="tiles">
        {dialogues.map((d) => (
          <button key={d.id} className="tile" onClick={() => setOpen(d.id)}>
            <Art name={d.pic} /><span>{j.dialogues[d.id][0]}</span>
          </button>
        ))}
      </div>
    </Shell>
  );
}

const languageNames = { es: "Spanish", fr: "French", sw: "Swahili", ar: "Arabic", rw: "Kinyarwanda", rn: "Kirundi" };

function Conversation({ dialogue, close }) {
  const { j, language, journey } = useAppState();
  const [turn, setTurn] = useState(0);
  const [said, setSaid] = useState([]);
  const meaning = j.dialogues[dialogue.id];
  const finished = turn >= dialogue.lines.length;

  const Line = ({ en, own, side, who }) => (
    <div className={`chat chat-${side}`}>
      <Person who={who} />
      <div className="bubble">
        <p lang="en" dir="ltr">{en}</p>
        {language !== "en" && <p className="own">{own}</p>}
        <Listen compact text={en} lang="en" />
      </div>
    </div>
  );

  return (
    <Shell title={meaning[0]} focusKey={`talk-${dialogue.id}`}>
      <article className="lesson">
        <div className="lesson-top"><button className="round" onClick={close} aria-label={j.ui.close}><Icon name="close" /></button></div>
        <h1 className="lesson-title">{meaning[0]}</h1>
        <div aria-live="polite">
          {dialogue.lines.slice(0, turn + 1).map(([ask, replies], i) => (
            <div key={ask}>
              {Line({ en: ask, own: meaning[i + 1][0], side: "them", who: dialogue.who })}
              {said[i] !== undefined && Line({ en: replies[said[i]], own: meaning[i + 1][said[i] + 1], side: "me", who: journey.who })}
            </div>
          ))}
        </div>
        {!finished ? (
          <div className="replies">
            <p>{j.ui.choose}</p>
            {dialogue.lines[turn][1].map((reply, i) => (
              <div className="reply" key={reply}>
                <button className="big-button is-plain" onClick={() => { setSaid([...said, i]); setTurn(turn + 1); }}>
                  <span><span lang="en" dir="ltr">{reply}</span>{language !== "en" && <small>{meaning[turn + 1][i + 1]}</small>}</span>
                </button>
                <Listen compact text={reply} lang="en" />
              </div>
            ))}
          </div>
        ) : (
          <div className="celebrate"><Art name="star" /><h2>{j.ui.great}</h2>
            <div className="row">
              <button className="big-button" onClick={() => { setTurn(0); setSaid([]); }}>{j.ui.restart}</button>
              <button className="big-button is-plain" onClick={close}>{j.ui.close}</button>
            </div>
          </div>
        )}
      </article>
    </Shell>
  );
}

export function HelpPage() {
  const { j } = useAppState();
  const rows = [
    ["911", "ambulance", j.ui.h911],
    ["988", "sad", j.ui.h988],
    ["211", "food", j.ui.h211],
    ["1-800-222-1222", "medicine", j.ui.poison],
  ];
  return (
    <Shell title={j.ui.help}>
      <div className="page-head"><h1>{j.ui.help}</h1></div>
      <ul className="help-list">
        {rows.map(([number, pic, label]) => (
          <li key={number}>
            <Art name={pic} />
            <div><p>{label}</p><CallButton number={number} /></div>
            <Listen compact text={label} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}
