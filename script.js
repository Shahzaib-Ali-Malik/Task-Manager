const topinp = document.querySelector("#top-inp");
const add = document.querySelector("#add");
const select = document.querySelector("select");
const ul = document.querySelector("ul");
const image = document.querySelector("img");

add.addEventListener("click", () => {
    image.style.display = "none";
  let value = topinp.value;
  let opt = select.value;
  let permanaentValue = value;
  if (value.trim() === "" || opt === "Select Catagory") return;
  

  let li = document.createElement("li");
  li.innerHTML += `<div class="big-div">
                        <div class = 'li-left'>
                            <i  class="ri-checkbox-blank-line"></i>
                            <span>${value}</span>
                            <p class='ptag'>${opt}</p>
                        </div>
                        <div class="btns">
                            <button class="edit">Edit</button>
                             <button class="del">Delete</button>
                            <button class="close">Close</button>
                        </div>
                    </div>
                    <div id="li-right">
                        <i class="ri-settings-3-fill"></i>
                    </div> `;

  ul.append(li);
  topinp.value = "";

  const span = li.querySelector("span");
  const checkbox = li.querySelector(".ri-checkbox-blank-line");
  const leftdiv = li.querySelector(".li-left");
  const setting = li.querySelector(".ri-settings-3-fill");
  const btns = li.querySelector(".btns");
  const edit = li.querySelector(".edit");
  const Delete = li.querySelector(".del");
  const close = li.querySelector(".close");
  const catagorydis = li.querySelector(".ptag");
  let undobtn = document.createElement("button");
  let replaceCheckbox = document.createElement("p");

  // CHECKBOX
  checkbox.addEventListener("click", () => {
    span.classList.add("complete");
    checkbox.remove();
    replaceCheckbox.innerHTML = `<i class="ri-check-double-fill"></i>`;
    replaceCheckbox.classList.add("btn-checklist");
    leftdiv.prepend(replaceCheckbox);

    //UNDO BTN

    undobtn.textContent = "Undo";
    undobtn.classList.add("undo");
    if (span.classList.contains("complete")) {
      edit.remove();
      btns.prepend(undobtn);
      undobtn.addEventListener("click", () => {
        replaceCheckbox.remove();
        leftdiv.prepend(checkbox);
        span.classList.remove("complete");
        undobtn.remove();
        btns.prepend(edit);
      });
    }
  });

  // SETTING

  setting.addEventListener("click", () => {
    setting.style.transform = "rotate(360deg)";
    btns.style.display = "flex";
  });

  // CLOSE

  close.addEventListener("click", () => {
    btns.style.display = "none";
  });

  // DELETE

  Delete.addEventListener("click", () => {
    li.remove();
    if(ul === "")  image.style.display = "";

  });

  // EDIT

  edit.addEventListener("click", () => {
    const editinp = document.createElement("input");
    const Confirm = document.createElement("button");
    const innerSelect = document.createElement("select");

    Confirm.textContent = "Confirm";
    Confirm.classList.add("Confirm");
    btns.prepend(Confirm);

    edit.style.display = "none";
    span.style.display = "none";

    leftdiv.insertBefore(editinp, catagorydis);
    editinp.classList.add("editinp");
    editinp.value = permanaentValue;
    catagorydis.style.display = "none";
    innerSelect.innerHTML = `
                <option value="Shopping"><i class="ri-shopping-cart-2-fill"></i>Shopping </option>
                <option value="Health">Health</option>
                <option value="Study">Study</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>`;

    innerSelect.value = opt;
    innerSelect.classList.add("innerselect");
    leftdiv.append(innerSelect);

    //CONFIRM BTN

    Confirm.addEventListener("click", ConfirmFun);

    function ConfirmFun() {
      permanaentValue = editinp.value;
      innerSelectValue = innerSelect.value;
      span.textContent = permanaentValue;

      editinp.remove();

      Confirm.remove();
      btns.prepend(edit);

      innerSelect.remove();
      leftdiv.append(catagorydis);
      catagorydis.textContent = innerSelectValue;

      span.style.display = "";
      catagorydis.style.display = "";
      edit.style.display = "";
    }
  });
});
