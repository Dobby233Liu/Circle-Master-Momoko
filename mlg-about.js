const openButton = document.querySelector("#mlg-about-dialog-open");
const dialog = document.querySelector("#mlg-about-dialog");
const closeButton = document.querySelector("#mlg-about-dialog-close");

const ERR_INVALID_ARTICLE = "MLG about dialog is not bound to any valid article template";
if (dialog?.dataset?.article == null)
    throw new Error(ERR_INVALID_ARTICLE);
const article = document.getElementsByName(dialog.dataset.article)[0];
if (article == null || !(article instanceof HTMLTemplateElement))
    throw new Error(ERR_INVALID_ARTICLE);
const articleContainer = dialog.querySelector(".mlg-about");
articleContainer.replaceChildren(article.content);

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