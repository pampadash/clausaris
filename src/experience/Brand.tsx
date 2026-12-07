export const logoUrl=import.meta.env.BASE_URL+'clausaris.svg';
export function Brand(){return <><img className="brand-symbol" src={logoUrl} alt="" width="31" height="40"/><span className="brand-type"><strong>CLAUSARIS</strong><small>CONTRATOS E DOCUMENTOS</small></span></>}
