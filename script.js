var arr = [
  {
    team: 'CSK',
    primary: 'yellow',
    secondary: 'blue',
    fullName: 'Chennai Super Kings',
    trophies: 5,
    captain: 'MS Dhoni',
  },
  {
    team: 'RCB',
    primary: 'red',
    secondary: 'black',
  },
  {
    team: 'MI',
    primary: 'blue',
    secondary: 'gold',
  },
  {
    team: 'KKR',
    primary: 'purple',
    secondary: 'gold',
  },
  {
    team: 'PBKS',
    primary: 'crimson',
    secondary: 'silver',
  },
  {
    team: 'SRH',
    primary: 'orange',
    secondary: 'black',
  },
]

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')
var main = document.querySelector('main')

btn.addEventListener('click', function(){

    var winner = arr[Math.floor(Math.random()*arr.length)]

    h1.innerHTML = winner.team;
    h1.style.backgroundColor = winner.primary;
    main.style.backgroundColor = winner.secondary;

    console.log(arr[num].team);
})
