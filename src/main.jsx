import React from 'react';
import {createRoot} from 'react-dom/client';
import './styles/site.css';
const root=document.getElementById('root');
function report(error){root.replaceChildren();const panel=document.createElement('pre');panel.style.cssText='position:fixed;inset:24px;z-index:99999;background:#222;color:#fff;padding:24px;white-space:pre-wrap;overflow:auto;font:16px monospace';panel.textContent='Portfolio startup error:\n'+(error?.stack||String(error));root.appendChild(panel);}
class Boundary extends React.Component {
 state={error:null};
 static getDerivedStateFromError(error){return {error};}
 render(){return this.state.error?<pre style={{position:'fixed',inset:24,zIndex:99999,background:'#222',color:'#fff',padding:24,whiteSpace:'pre-wrap',overflow:'auto'}}>{'Portfolio rendering error:\n'+(this.state.error.stack||String(this.state.error))}</pre>:this.props.children;}
}
import('./App.jsx').then(({default:App})=>createRoot(root).render(<Boundary><App/></Boundary>)).catch(report);
