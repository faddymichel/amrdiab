#!/usr/bin/env node

import Keyboard from './index.js';
import { spawn } from 'node:child_process';
import { readdir as list, writeFile as write } from 'fs/promises';
import { createWriteStream } from 'node:fs';
import { Console } from 'node:console';
import { emitKeypressEvents as sense } from 'node:readline';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { parse } from 'node:path';
import Log from './log.js';

export default await new class Keyboardist extends Keyboard {

#debug = 'ignore';
#path = parse ( new URL ( import .meta .url ) .pathname ) .dir + '/sound';

log = new Log () .$;

constructor () {

super ();

sense ( input );

if  ( input .isTTY )
input .setRawMode ( true );

};

async main ( ... argv ) {

await write (

this .#path + '/index.orc',
( await list ( this .#path + '/orc/' ) )
.filter ( file => file .endsWith ( '.part' ) )
.map ( part => `#include "${ part }"` )
.join ( '\n' ),
'utf8'

);

this .bash ( `makecsd -o ${ this .#path }/engine.csd ${ this .#path }/index.orc ${ this .#path }/orc/*.part`, {

stdio: [ 'ignore', 'pipe', this .#debug ],
exit: error => {

if ( error )
return this .log ( "shit!" );

const synth = this .synth = spawn ( 'bash', [

'-c',
`csound -L stdin -o dac ${ this .#path }/engine.csd`

], { stdio: [ 'pipe', 'ignore', this .#debug ] } );

synth .on ( 'spawn', () => {

const controller = new Console ( synth .stdin );

this .controller = controller .log .bind ( controller );

input .on ( 'keypress', this .processor = this .process .bind ( this ) );

process .on ( 'exit', () => {

synth .kill ();
this .log ( "Mashy bye" );

} );

} ) .on ( 'exit', code => {

this .log ( `The synthesizer subprocess exited with code (${ code }` );

this .escape;

} );

}

} );

};

async bash ( line, { stdio, ... events } ) {

const process = spawn ( 'bash', [ '-c', line ], { stdio } );

if ( typeof events === 'object' )
for ( const [ event, handler ] of Object .entries ( events ) )
process .on ( event, handler );

const output = [];

for await ( const line of process .stdout )
output .push ( line );

return new Promise ( done => process .on ( 'exit', status => done ( { status, output } ) ) );

};

process ( character, { name } ) {

const key = name || character;
const value = this [ key ];

if ( value === undefined )
return this .log ( 'mafeesh ' + key );

else if ( value === Symbol .for ( 'exit' ) )
return process .exit ();

this .controller ( value );
// this .log ( value );

};

} () .main ( ... process .argv .slice ( 2 ) );
