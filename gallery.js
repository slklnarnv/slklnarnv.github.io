const shots = [
  ['closeup-imagery','Central Australia','The ISS above central Australia in Orbital'],
  ['earth-overview','Orbit over the Pacific','The station’s orbit traced across the Pacific Ocean'],
  ['modules-exploded','Module explorer','The station separated into modules with the Cupola selected'],
  ['inspect-detail','Solar arrays','A close view of the truss and solar arrays'],
  ['city-lights','North America at night','City lights below the station at night'],
  ['iss','Sunrise over the Atlantic','The Sun rising behind the ISS over the Atlantic']
];
const stage = document.querySelector('#shot');
const strip = document.querySelector('#frames');
const caption = document.querySelector('#caption');
function show(index) {
  const [file, title, description] = shots[index];
  stage.src = file+'.webp';
  stage.alt = description;
  caption.textContent = title;
  Array.from(strip.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
}
shots.forEach(([file,title],i)=>{
  const button = document.createElement('button');
  button.setAttribute('aria-label',title);
  button.title = title;
  const image = new Image();
  image.src = file+'.webp';
  image.alt = '';
  button.append(image);
  button.onclick = ()=>show(i);
  strip.append(button);
});
strip.onkeydown = event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const next = (Array.from(strip.children).indexOf(event.target)+(event.key==='ArrowLeft'?-1:1)+shots.length)%shots.length;
  strip.children[next].focus();
  show(next);
};
show(0);
