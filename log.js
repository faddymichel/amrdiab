export default class Log {

$ = this .#function .bind ( this );

#function ( ... argv ) {

console .log ( ... argv );

};

};
