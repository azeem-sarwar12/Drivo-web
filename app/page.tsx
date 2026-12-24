import Script from "next/script";

export default function Home() {
  return (
    <>
      <aside id="side">
      <div className="brand">DRI<b>VO</b><small>Clickable prototype · exact Figma screens</small></div>
      <div className="sw"><button id="sw-p" data-app="p">Passenger app</button><button id="sw-d" data-app="d">Driver app</button></div>
      <div className="cur" id="cur"></div>
      <div className="ctl"><button id="b-back">← Back</button><button id="b-restart">Restart</button><button id="b-hint">Hotspots</button></div>
      <nav id="flows"></nav>
      </aside>
      <main id="stage"><div className="phone" id="phone"><div className="scr" id="scr"><div style={{position:"absolute",inset:0,display:"grid",placeItems:"center",color:"#6B7389",fontSize:14}}>Loading screens…</div></div></div></main>
      <Script src="/player.js" strategy="afterInteractive" />
    </>
  );
}
