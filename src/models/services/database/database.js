
import Dexie from 'dexie';

export const db = new Dexie('FFBB');

db.version(1).stores({
    clubs: 'code, nom, latitude, longitude',
    distances: '[clubOrigin+clubDestination], distanceKm'
});
