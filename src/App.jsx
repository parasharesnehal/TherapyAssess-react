import React from 'react';

export default function App(){
  // The app loads the original site preserved under /original_site/index.html inside an iframe.
  // This keeps the original site "just as it is" while wrapping it into a React project scaffold.
  return (
    <div style={{height: '100vh', margin:0, padding:0}}>
      <iframe
        title="Original TherapyAssess Site"
        src="/original_site/index.html"
        style={{border: 'none', width: '100%', height: '100%'}}
        sandbox="allow-forms allow-modals allow-popups allow-same-origin allow-scripts"
      />
    </div>
  );
}
