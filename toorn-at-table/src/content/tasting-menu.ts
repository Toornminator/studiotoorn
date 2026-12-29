import type { Locale } from "@/i18n/config";

type Text = Record<Locale, string>;
const tr = (en: string, es: string, nl: string): Text => ({ en, es, nl });
type Ingredient = { name: Text; origin: Text; story: Text; source?: string };
type Course = {
  title: Text;
  subtitle: Text;
  chapter: Text;
  story: Text;
  tasting: Text;
  ingredients: Ingredient[];
  recipe?: string;
};
export const menuCopy = {
  eyebrow: tr("The tasting room · A festive menu", "La sala de degustación · Un menú festivo", "De proefkamer · Een feestelijk menu"),
  title: tr("Six courses. One table.", "Seis pases. Una mesa.", "Zes gangen. Eén tafel."),
  intro: tr("Follow the evening from the first warm bite to the final broken piece of chocolate. Six dishes, their stories, and the places that inspire them.", "Recorre la velada desde el primer bocado caliente hasta el último trozo de chocolate. Seis platos, sus historias y los lugares que los inspiran.", "Volg de avond van de eerste warme hap tot het laatste gebroken stukje chocolade. Zes gerechten, hun verhalen en de plekken die ze inspireren."),
  sample: tr("A festive example of a bespoke private dinner. Ingredients and the final menu are agreed with each guest; availability and dietary needs come first.", "Un ejemplo festivo de una cena privada a medida. Los ingredientes y el menú final se acuerdan con cada grupo; la disponibilidad y las necesidades alimentarias son prioritarias.", "Een feestelijk voorbeeld van een privé-diner op maat. Ingrediënten en het definitieve menu stemmen we af met de gasten, rekening houdend met beschikbaarheid en dieetwensen."),
  start: tr("Explore the menu", "Explora el menú", "Ontdek het menu"),
  pick: tr("Choose a course", "Elige un pase", "Kies een gang"),
  course: tr("Course", "Pase", "Gang"),
  taste: tr("On the palate", "En el paladar", "Op het palet"),
  origin: tr("Behind the ingredients", "Detrás de los ingredientes", "Het verhaal achter de ingrediënten"),
  read: tr("Read the origin story", "Descubre el origen", "Ontdek de herkomst"),
  source: tr("About this ingredient ↗", "Sobre este ingrediente ↗", "Over dit ingrediënt ↗"),
  recipe: tr("From my cookbook ↗", "De mi recetario ↗", "Uit mijn kookboek ↗"),
  prev: tr("Previous course", "Pase anterior", "Vorige gang"),
  next: tr("Next course", "Siguiente pase", "Volgende gang"),
  restart: tr("Back to the first bite", "Volver al primer bocado", "Terug naar de eerste hap"),
  illustration: tr("Illustrative plate study", "Ilustración conceptual del plato", "Illustratieve bordstudie"),
  ctaTitle: tr("Your table, your story.", "Tu mesa, tu historia.", "Jouw tafel, jouw verhaal."),
  ctaBody: tr("No two tables are the same. Tell me what you love, what you avoid, and what you want the evening to feel like.", "No hay dos mesas iguales. Cuéntame qué te gusta, qué prefieres evitar y cómo quieres sentirte esa noche.", "Geen twee tafels zijn hetzelfde. Vertel me waar je van houdt, wat je liever vermijdt en welk gevoel de avond moet geven."),
  cta: tr("Plan your private dinner", "Planea tu cena privada", "Plan je privé-diner"),
  metaTitle: tr("Interactive tasting menu", "Menú degustación interactivo", "Interactieve menukaart"),
  metaDescription: tr("Explore six courses from TOORN at table, their flavours, culinary origins and the stories behind the ingredients. A private dining experience on the Costa del Sol.", "Descubre seis pases de TOORN at table, sus sabores, orígenes culinarios e historias. Una experiencia gastronómica privada en la Costa del Sol.", "Ontdek zes gangen van TOORN at table, hun smaken, culinaire herkomst en ingrediëntenverhalen. Privé-dineren aan de Costa del Sol."),
};

export const tastingCourses: Course[] = [
  {
    title: tr("Mortadella & Pistachio Brioche", "Brioche de mortadela y pistacho", "Brioche met mortadella & pistache"),
    subtitle: tr("Toasted brioche · folded mortadella · pistachio cream · toasted pistachio", "Brioche tostado · mortadela · crema de pistacho · pistacho tostado", "Geroosterde brioche · mortadella · pistachecrème · geroosterde pistache"),
    chapter: tr("The welcome", "La bienvenida", "De ontvangst"),
    story: tr("A small warm bite to begin. Soft, buttery bread, delicate folds of mortadella and a nutty cream, finished with a little crunch. An Italian deli in a single mouthful.", "Un pequeño bocado caliente para empezar. Pan tierno y mantecoso, finos pliegues de mortadela y crema de pistacho, con un toque crujiente. Una charcutería italiana en un bocado.", "Een kleine warme hap om te beginnen. Zacht, boterig brood, dunne plooien mortadella en een romige notensmaak, met een krokante afwerking. Een Italiaanse delicatessenwinkel in één hap."),
    tasting: tr("Buttery · savoury · nutty", "Mantecoso · sabroso · frutos secos", "Boterig · hartig · nootachtig"),
    recipe: "brioche-mortadella-pistache",
    ingredients: [
      {name: tr("Mortadella", "Mortadela", "Mortadella"), origin: tr("Bologna, Italy · culinary tradition", "Bolonia, Italia · tradición", "Bologna, Italië · culinaire traditie"), story: tr("Bologna is closely associated with this finely ground pork delicacy. Its soft texture and gentle seasoning make it a natural partner for toasted brioche.", "Bolonia está estrechamente ligada a este embutido de cerdo de textura fina. Su suavidad y su delicado punto de especias acompañan al brioche tostado.", "Bologna is nauw verbonden met deze fijn gemalen varkensvleesdelicatesse. De zachte structuur en milde kruiding passen bij de geroosterde brioche."), source: "https://mortadellabologna.com/en/mortadella-bologna/"},
      {name: tr("Pistachio", "Pistacho", "Pistache"), origin: tr("Mediterranean pantry", "Despensa mediterránea", "Mediterrane voorraadkast"), story: tr("The same nut is used two ways: silky cream and toasted fragments. The contrast is more important than piling on richness.", "El mismo fruto seco de dos maneras: crema sedosa y trocitos tostados. El contraste importa más que añadir riqueza.", "Dezelfde noot op twee manieren: een zijdezachte crème en geroosterde stukjes. Het contrast is belangrijker dan nog meer rijkdom.")}
    ]
  },
  {
    title: tr("Chilled Cucumber & Green Apple Soup", "Sopa fría de pepino y manzana verde", "Koude komkommer-groeneappelsoep"),
    subtitle: tr("Cucumber · Granny Smith · lime · fresh mint · yoghurt", "Pepino · Granny Smith · lima · menta fresca · yogur", "Komkommer · Granny Smith · limoen · verse munt · yoghurt"),
    chapter: tr("A breath of fresh air", "Un soplo de aire fresco", "Een frisse pauze"),
    story: tr("Served ice cold in a small glass. The apple sharpens the cucumber, lime lifts the mint, and a touch of yoghurt brings them together. A pause before the richer courses.", "Servida muy fría en un vaso pequeño. La manzana realza el pepino, la lima despierta la menta y un toque de yogur lo une todo. Una pausa antes de los platos más intensos.", "IJskoud geserveerd in een klein glaasje. De appel verscherpt de komkommer, limoen tilt de munt op en een beetje yoghurt brengt alles samen. Een pauze vóór de rijkere gangen."),
    tasting: tr("Cool · bright · quietly creamy", "Fresco · cítrico · cremoso", "Koel · friszuur · licht romig"),
    ingredients: [
      {name: tr("Cucumber & apple", "Pepino y manzana", "Komkommer & appel"), origin: tr("Fresh market produce", "Productos frescos de mercado", "Verse marktproducten"), story: tr("Cucumber gives the soup its clean, watery freshness. Granny Smith provides a crisp acidity without an overpowering sweetness.", "El pepino aporta una frescura limpia y ligera. La Granny Smith aporta acidez crujiente sin un dulzor excesivo.", "Komkommer zorgt voor een schone, waterige frisheid. Granny Smith geeft knapperig zuur zonder overheersend zoet.")},
      {name: tr("Mint & lime", "Menta y lima", "Munt & limoen"), origin: tr("Fresh herbs and citrus", "Hierbas frescas y cítricos", "Verse kruiden en citrus"), story: tr("Fresh mint makes the aroma feel cooler; lime adds a bright finish. A little dairy rounds out the acidity.", "La menta fresca enfría la sensación aromática; la lima aporta un final vivo. Un poco de lácteo suaviza la acidez.", "Verse munt maakt het aroma koeler; limoen zorgt voor een frisse afdronk. Een beetje zuivel rondt de zuren af.")}
    ]
  },
  {
    title: tr("Fuet Tartare & Caviar", "Tartar de fuet y caviar", "Fuet-tartaar & kaviaar"),
    subtitle: tr("Fuet · shallot · cornichons · mustard · egg yolk cream · crisp toast · optional sturgeon caviar", "Fuet · chalota · pepinillos · mostaza · crema de yema · tostada crujiente · caviar de esturión opcional", "Fuet · sjalot · cornichons · mosterd · eidooiercrème · krokante toast · optionele steurkaviaar"),
    chapter: tr("Salt and texture", "Sal y textura", "Zout en textuur"),
    story: tr("A different kind of tartare, built from cured sausage rather than raw beef. Finely chopped fuet meets the bite of pickles and the silkiness of a cooked egg yolk cream. A few pearls of caviar, when available, finish the plate.", "Un tartar diferente, hecho con embutido curado en vez de carne cruda. Fuet picado, el punto ácido de los encurtidos y una suave crema de yema cocida. Unas perlas de caviar, cuando está disponible, completan el plato.", "Een andere tartaar, van gedroogde worst in plaats van rauw rundvlees. Fijngehakte fuet ontmoet het zuur van augurk en de zachtheid van een crème van gekookte eidooier. Enkele parels kaviaar, wanneer beschikbaar, maken het af."),
    tasting: tr("Salty · delicate · crisp", "Salino · delicado · crujiente", "Zilt · verfijnd · krokant"),
    ingredients: [
      {name: tr("Fuet", "Fuet", "Fuet"), origin: tr("Catalan charcuterie tradition", "Tradición charcutera catalana", "Catalaanse charcuterietraditie"), story: tr("Fuet is a slender dry-cured sausage. Chopping it finely changes the way its savoury flavour is experienced, while keeping its characteristic texture.", "El fuet es un embutido fino y curado. Al picarlo cambia la forma de percibir su sabor, conservando su textura característica.", "Fuet is een dunne, gedroogde worst. Door fijn te hakken verandert de smaakbeleving, terwijl de kenmerkende structuur behouden blijft.")},
      {name: tr("Sturgeon caviar", "Caviar de esturión", "Steurkaviaar"), origin: tr("Subject to availability", "Según disponibilidad", "Afhankelijk van beschikbaarheid"), story: tr("Sturgeon roe brings a delicate pop and saline finish. The exact variety and producer depend on the caviar selected for the dinner.", "Las huevas de esturión aportan un estallido delicado y un final salino. La variedad y el productor dependen del caviar elegido para la cena.", "Steureitjes geven een delicate pop en zilte afdronk. De exacte soort en producent hangen af van de kaviaar die voor het diner wordt geselecteerd.")}
    ]
  },
  {
    title: tr("Roast Beef Tonnato", "Roast beef tonnato", "Roastbeef tonnato"),
    subtitle: tr("Finely sliced beef · Bonito del Norte & anchovy sauce · fried capers · lemon", "Ternera asada en láminas · salsa de bonito del norte y anchoa · alcaparras fritas · limón", "Dungesneden roastbeef · Bonito del Norte & ansjovissaus · gefrituurde kappertjes · citroen"),
    chapter: tr("Land meets sea", "La tierra y el mar", "Land ontmoet zee"),
    story: tr("Inspired by the Piedmontese vitello tonnato, but with roast beef and Spanish Bonito del Norte. The creamy fish sauce sits against thin slices of meat. Fried capers give a little sharpness and crackle.", "Inspirado en el vitello tonnato piamontés, pero con roast beef y bonito del norte. La salsa cremosa de pescado contrasta con finas láminas de carne. Las alcaparras fritas aportan acidez y un crujido.", "Geïnspireerd op de Piemontese vitello tonnato, maar met roastbeef en Spaanse Bonito del Norte. De romige vissaus contrasteert met dunne plakjes vlees. Gefrituurde kappertjes geven zuur en een krokantje."),
    tasting: tr("Umami · tangy · silky", "Umami · ácido · sedoso", "Umami · friszuur · zijdezacht"),
    recipe: "vitello-tonnato",
    ingredients: [
      {name: tr("Bonito del Norte", "Bonito del norte", "Bonito del Norte"), origin: tr("Northern Spanish culinary tradition", "Tradición del norte de España", "Noord-Spaanse culinaire traditie"), story: tr("Bonito del Norte is albacore tuna. Its pale, fine flesh is ideal for a sauce where the fish gives depth without overwhelming the beef.", "El bonito del norte es atún blanco. Su carne clara y delicada resulta ideal para una salsa que aporta profundidad sin tapar la carne.", "Bonito del Norte is witte tonijn. Het bleke, fijne vlees past bij een saus die diepte geeft zonder de roastbeef te overheersen.")},
      {name: tr("Capers & anchovies", "Alcaparras y anchoas", "Kappertjes & ansjovis"), origin: tr("Mediterranean pantry", "Despensa mediterránea", "Mediterrane voorraadkast"), story: tr("Anchovies add savoury depth; capers bring briny acidity. Frying some of the capers turns them into a contrasting crisp garnish.", "Las anchoas aportan umami; las alcaparras, acidez salina. Algunas alcaparras fritas se convierten en un contraste crujiente.", "Ansjovis geeft hartige diepte; kappertjes brengen zilt zuur. Door een deel van de kappertjes te frituren ontstaat een krokant contrast.")}
    ]
  },
  {
    title: tr("Temple Bar 18 Slow-Braised Beef", "Ternera estofada con Temple Bar 18", "Langzaam gestoofd rundvlees met Temple Bar 18"),
    subtitle: tr("Irish single malt · buttery potato mousseline · grilled vegetables · crisp pancetta", "Whiskey irlandés single malt · muselina de patata · verduras a la parrilla · panceta crujiente", "Ierse single malt · boterige aardappelmousseline · gegrilde groenten · krokante pancetta"),
    chapter: tr("The heart of the evening", "El corazón de la velada", "Het hart van de avond"),
    story: tr("My slow-cooked beef is the centre of this menu. Hours of gentle cooking, a deep sauce, smooth potato mousseline and a crisp finish. The whiskey brings a story of its own: Irish single malt and the oak of Argentina's wine country.", "Mi ternera estofada es el corazón del menú. Horas de cocción suave, una salsa intensa, muselina de patata y un final crujiente. El whiskey tiene su propia historia: malta irlandesa y el roble de las regiones vinícolas argentinas.", "Mijn langzaam gegaarde rundvlees is het hart van dit menu. Uren zacht garen, een diepe saus, gladde aardappelmousseline en een krokante afwerking. De whiskey vertelt een eigen verhaal: Ierse single malt en het eikenhout van Argentijns wijnland."),
    tasting: tr("Deep · warming · generous", "Intenso · cálido · generoso", "Diep · verwarmend · royaal"),
    ingredients: [
      {name: tr("The Temple Bar 18 Year Old", "The Temple Bar 18 años", "The Temple Bar 18 Year Old"), origin: tr("Ireland × Mendoza, Argentina", "Irlanda × Mendoza, Argentina", "Ierland × Mendoza, Argentinië"), story: tr("An 18-year-old Irish single malt finished in Argentine Malbec wine casks from Mendoza. The marriage of malt and wine-seasoned oak is the inspiration for this braise. This dish contains added alcohol; an alternative can be discussed.", "Un single malt irlandés de 18 años acabado en barricas de Malbec argentino de Mendoza. La unión de la malta y el roble envinado inspira este guiso. El plato contiene alcohol añadido; podemos acordar una alternativa.", "Een 18 jaar oude Ierse single malt, afgewerkt in Argentijnse Malbec-wijnvaten uit Mendoza. De combinatie van malt en met wijn doordrenkt eikenhout inspireert deze stoof. Het gerecht bevat toegevoegde alcohol; een alternatief is bespreekbaar."), source: "https://shop.thetemplebarpub.com/products/the-temple-bar-18-year-old-malbec-wine-finish"},
      {name: tr("Potato mousseline & pancetta", "Muselina de patata y panceta", "Aardappelmousseline & pancetta"), origin: tr("French technique · Italian charcuterie", "Técnica francesa · charcutería italiana", "Franse techniek · Italiaanse charcuterie"), story: tr("Mousseline is a fine, butter-enriched potato purée. Crisp pancetta and grilled vegetables counter its softness, and the richness of the braise.", "La muselina es un puré fino de patata enriquecido con mantequilla. La panceta crujiente y las verduras a la parrilla contrastan con su suavidad y con la intensidad del guiso.", "Mousseline is een fijne met boter verrijkte aardappelpuree. Krokante pancetta en gegrilde groenten bieden tegenwicht aan de zachtheid en de rijke stoof.")}
    ]
  },
  {
    title: tr("The Dessert Smash", "The Dessert Smash", "The Dessert Smash"),
    subtitle: tr("Brownie · vanilla pastry cream · meringue · berries · passion fruit · salted caramel · chocolate · biscuit crumble", "Brownie · crema pastelera de vainilla · merengue · frutos rojos · maracuyá · caramelo salado · chocolate · crumble de galleta", "Brownie · vanille-banketbakkersroom · meringue · rood fruit · passievrucht · gezouten karamel · chocolade · koekkruim"),
    chapter: tr("Break the rules", "Romper las reglas", "Breek de regels"),
    story: tr("No formal dessert plate. Chocolate, creams, fruit and crisp meringue come together at the table in a playful composition to break, share and discover. The last course belongs to everyone.", "Sin un plato de postre convencional. Chocolate, cremas, fruta y merengue crujiente se reúnen en la mesa en una composición lúdica para romper, compartir y descubrir. El último pase es de todos.", "Geen formeel dessertbord. Chocolade, crèmes, fruit en krokante meringue komen aan tafel samen in een speelse compositie om te breken, te delen en te ontdekken. De laatste gang is van iedereen."),
    tasting: tr("Rich · sharp · crunchy · playful", "Intenso · ácido · crujiente · divertido", "Rijk · friszuur · krokant · speels"),
    recipe: "brownie-fleur-de-sel",
    ingredients: [
      {name: tr("Chocolate & brownie", "Chocolate y brownie", "Chocolade & brownie"), origin: tr("The patisserie", "La pastelería", "De patisserie"), story: tr("A dense brownie anchors the dessert. Thin chocolate pieces make the experience tactile: the snap is part of the bite.", "Un brownie denso da cuerpo al postre. Las láminas de chocolate añaden una sensación táctil: el crujido forma parte del bocado.", "Een compacte brownie vormt de basis. Dunne chocoladescherven maken de ervaring tastbaar: de kraak hoort bij de hap.")},
      {name: tr("Passion fruit, berries & meringue", "Maracuyá, frutos rojos y merengue", "Passievrucht, rood fruit & meringue"), origin: tr("Fruit and classic pastry techniques", "Fruta y técnicas clásicas de pastelería", "Fruit en klassieke patisserietechnieken"), story: tr("The acidity of the fruit cuts through caramel and cream. Airy meringue adds a crisp, almost weightless texture.", "La acidez de la fruta aligera el caramelo y la crema. El merengue añade una textura crujiente y casi ingrávida.", "De zuren van het fruit doorbreken karamel en room. Luchtige meringue voegt een krokante, bijna gewichtloze structuur toe.")}
    ]
  }
];
