// Runs before first paint so the page never flashes the wrong colour mode.
const SCRIPT = `(function(){try{var m=localStorage.getItem('dt-mode');if(m!=='light'&&m!=='dark'){m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-mode',m)}catch(e){}document.documentElement.classList.add('js')})();`

export function ModeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
