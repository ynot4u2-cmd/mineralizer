(() => {
  const en = {
    hmShort:"The heatmap uses color to highlight image areas relevant to identification suggestions. The colors shown are from an actual app test using an AI-generated image. Additional colors correspond to other suggestions; intensity does not indicate identification confidence.",
    navHeatmap:"Heatmap",hmEyebrow:"AI MADE VISIBLE",hmTitle:"See what the AI sees.",
    hmIntro:"Which parts of an image are particularly relevant to identification? The heatmap reveals which areas Mineralizer uses to support its suggestions.",
    hmTiger:"Tiger's eye",hmMoon:"Moonstone",
    hmExplanation:"In this test image, two different stones are arranged one above the other. The red and cyan highlights emphasize different areas of the image.",
    hmNote:"Actual app test using an AI-generated image. Additional colors correspond to other suggestions. Color intensity indicates relative activations, not identification confidence.",
    hmOriginal:"Original",hmOverlay:"Heatmap",
    hmOriginalAlt:"Tiger's eye above moonstone, original view in Mineralizer",
    hmOverlayAlt:"Actual Mineralizer heatmap: tiger's eye in red and moonstone in cyan",
    hmFooter:"Calculated directly in the app · on your smartphone",
    navFeatures:"Features", navGallery:"See the app", navPrivacy:"Privacy", eyebrow:"MINERALOGY MEETS AI",
    heroTitle:"What did <em>you discover?</em>", heroIntro:"Explore minerals and rocks with AI right on your smartphone. Take a photo, identify your find and explore the world of geology – even without internet.",
    play:"Google Play", discover:"Explore the app <span aria-hidden='true'>↓</span>", release:"Android · Available after release on Google Play",
    heroFoot1:"On-device AI",heroFoot2:"Minerals & rocks",heroFoot3:"For explorers & collectors",
    featuresEyebrow:"YOUR DIGITAL FIELD KIT",featuresTitle:"From discovery to identification.",featuresIntro:"On a hike, in a museum or with your own collection: Mineralizer brings image recognition and mineralogical knowledge together.",
    f1title:"Identify. Even offline.",f1copy:"AI analyses your photo directly on your smartphone. Recognition works even where no mobile signal is available.",
    f2title:"Add what you know.",f2copy:"Narrow the possibilities using additional mineralogical properties such as hardness and density.",
    f3title:"Every find has a story.",f3copy:"Save your discoveries with photos and find information. Revisit your personal collection whenever you like.",
    galleryEyebrow:"MINERALIZER IN ACTION",galleryTitle:"More than image recognition.",galleryIntro:"See the AI heatmap in action, explore the mineral directory, image quiz and your personal find collection.",
    g1:"Offline AI",g2:"AI identification & filters",g3:"Heatmap",g4:"Mineral directory",g5:"Picture quiz",g6:"Find collection",
    closingTitle:"Your next find awaits.",closingCopy:"Found an interesting rock? Take a photo first. Explore the diversity of minerals and rocks with Mineralizer.",
    terms:"Terms of Service",legal:"Legal notice"
  };
  const entries = Array.from(document.querySelectorAll("[data-i18n]")).map(el => ({el,key:el.dataset.i18n,de:el.innerHTML}));
  const altEntries = Array.from(document.querySelectorAll("[data-alt-key]")).map(el => ({el,key:el.dataset.altKey,de:el.alt}));
  const labels = {scan:"g1",result:"g2",heatmap:"g3",directory:"g4",quiz:"g5",journal:"g6"};
  const cards = Array.from(document.querySelectorAll(".gallery-card"));
  const dialog = document.getElementById("lightbox");
  const zoomImage = document.getElementById("lightbox-image");
  const close = dialog.querySelector(".close");
  let language = "de", lastFocus = null;
  function setLanguage(next, updateUrl=true) {
    language = next === "en" ? "en" : "de";
    document.documentElement.lang = language;
    document.title = language === "en" ? "Mineralizer – Explore minerals and rocks" : "Mineralizer – Mineralien und Gesteine entdecken";
    entries.forEach(({el,key,de}) => {el.innerHTML = language === "en" && en[key] ? en[key] : de});
    altEntries.forEach(({el,key,de}) => {el.alt = language === "en" && en[key] ? en[key] : de});
    document.getElementById("de").setAttribute("aria-pressed", language === "de");
    document.getElementById("en").setAttribute("aria-pressed", language === "en");
    document.getElementById("hero-screen").src = "assets/screen-" + language + ".jpg";
    cards.forEach(card => {
      const img = card.querySelector("img");
      img.src = "assets/" + language + "-" + card.dataset.shot + ".jpg";
      img.alt = card.querySelector(".gallery-caption span").textContent;
      card.setAttribute("aria-label", img.alt);
    });
    if(updateUrl) {
      try { const address = new URL(location.href);if(language==="en") address.searchParams.set("lang","en");else address.searchParams.delete("lang");history.replaceState(null,"",address.href); } catch {}
    }
  }
  document.getElementById("de").addEventListener("click",()=>setLanguage("de"));
  document.getElementById("en").addEventListener("click",()=>setLanguage("en"));
  cards.forEach(card=>card.addEventListener("click",()=>{
    const img=card.querySelector("img");lastFocus=card;zoomImage.src=img.src;zoomImage.alt=img.alt;
    if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
  }));
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",ev=>{if(ev.target===dialog)dialog.close()});
  dialog.addEventListener("close",()=>{if(lastFocus)lastFocus.focus()});
  setLanguage(new URLSearchParams(location.search).get("lang"),false);
})();
