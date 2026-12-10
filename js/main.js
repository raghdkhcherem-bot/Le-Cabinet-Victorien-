import {initNav,initTheme} from "./ui.js";
initNav();initTheme();
const p=document.body.dataset.page;
if(p==="bibliotheque")import("./library.js").then(m=>m.initGrid());
if(p==="livre")import("./library.js").then(m=>m.initDetail());
if(p==="contact")import("./form.js").then(m=>m.initForm());
if(p==="accueil")import("./library.js").then(m=>m.initFeatured());
