/* Seasonal skins: the app changes its look on certain days of the year, using the tablet's date.
   - To change the dates: edit start and end ("MM-DD", month-day, every year). Both days count.
     If start is later than end the skin runs over New Year (for example start '12-20', end '01-05').
   - To switch a skin off: set on to false. To switch it back on: set on to true.
   - To add a skin: add a line below with a new id, then write its look in css/app.css under
     [data-skin="<id>"] (a skin needs its own CSS). If two skins overlap, the first in the list wins. */
NS.SKINS = [
  { id: 'christmas', name: 'Christmas', start: '12-01', end: '12-31', on: true }
];
