export default class Keyboard {

constructor () {

for ( const key of this .#tone .keys () )
Object .defineProperty ( this, key, { get () {

this .#tone .key = key;

return this .note;

} } );

/*
for ( let key = 0; key <= 9; key++ )
Object .defineProperty ( this, key, { get () {

this .log ( 'program', this .program = key + parseInt ( this .program / 10 ) * 10 );

return this .note;

} } );
*/

};

static tone = [

'z', 'x', 'c', 'v', 'm', ',', '.', '/',
'a', 's', 'd', 'f', 'j', 'k', 'l', ';',
'q', 'w', 'e', 'r', 'u', 'i', 'o', 'p'

];

#tone = new Map ( Keyboard .tone .map (

( key, tone ) => [ key, { tone, detune: 0 } ]

) );

get key () { return this .#tone .get ( this .#tone .key ) };

get tone () {

const { tone, detune } = this .key;

return tone + detune/4

};

#octave = 4;

get octave () {

return this .#octave * 12;

};

get [ '{' ] () { return this .#detune ( -1 ) };
get [ '}' ] () { return this .#detune ( 1 ) };

#detune ( sika ) {

const { key } = this;
const { detune } = key;

if ( sika > 0 && detune < 2 )
key .detune++;

else if ( sika < 0 && detune > -2 )
key .detune--;

this .log ( key .detune );

return this .note;

};

program = 0;

#program ( number ) {

this .log ( 'program', this .program += number );

return this .note;

};

get [ '=' ] () { return this .#program ( 1 ) };

get [ '+' ] () { return this .#program ( 10 ) };

get [ '-' ] () { return this .#program ( -1 ) };

get [ '_' ] () { return this .#program ( -10 ) };

get note () {

return `i "lead" 0 .25 ${ this .tone } 127`;

};

get escape () { return Symbol .for ( 'exit' ) };

};
