const dialog = document.querySelector("#mlg-about-dialog");

const ERR_NO_VALID_ARTICLES = "Dialog is not bound to any valid articles";
if (dialog?.dataset?.article == null)
    throw new Error(ERR_NO_VALID_ARTICLES);
const articlesRaw = Array.from(document.getElementsByName(dialog.dataset.article));
if (articlesRaw == null || articlesRaw.length == 0)
    throw new Error(ERR_NO_VALID_ARTICLES);
const articles = Object.fromEntries(articlesRaw.map((i) => [i.lang ?? "", i]));

const articleContainer = dialog.querySelector(".mlg-about");
function setArticle(article) {
    articleContainer.replaceChildren(...article.content.cloneNode(true).childNodes);
}

function getArticleByLanguages(articles, languages) {
    const closestLanguage =
        languages[Object.keys(articles).map(i => languages.indexOf(i))
            .filter(i => i >= 0).sort()[0]] ?? "";
    const result = articles[closestLanguage] ?? articles[document.documentElement.lang];
    if (result == null)
        throw new Error("No article found for the current language, and no fallback was found");
    if (!(result instanceof HTMLTemplateElement))
        throw new Error("Article template for the current language is invalid");
    return result;
}
setArticle(getArticleByLanguages(articles, [""]));
document.addEventListener("d2l_languagechange", function (event) {
    setArticle(getArticleByLanguages(articles, event.detail.languages));
});

const openButton = document.querySelector("#mlg-about-dialog-open");
const closeButton = document.querySelector("#mlg-about-dialog-close");

function doNotBubble(event) {
    event.stopPropagation();
}

openButton.addEventListener("click", function (event) {
    event.stopPropagation();
    dialog.showModal();
});

dialog.addEventListener("click", function (event) {
    event.stopPropagation();
    if (event.target === this)
        this.close();
});
dialog.addEventListener("mousedown", doNotBubble);
dialog.addEventListener("touchstart", doNotBubble);

closeButton.addEventListener("click", function (event) {
    if (this.parent instanceof HTMLDialogElement)
        this.parent.close();
});