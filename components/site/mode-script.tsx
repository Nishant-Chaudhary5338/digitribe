/** The home page is always night; every other page is light. Set before first paint, no flash. */
const SCRIPT = `(function(){var d=document.documentElement;d.setAttribute('data-mode',location.pathname==='/'?'dark':'light');d.classList.add('js')})();`

export function ModeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
