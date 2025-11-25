class FormBuilder {
    constructor(fields) {
        this.fields = fields;
    }

    renderForm() {
        let html = `<form id="dynamicForm">`;
        this.fields.forEach(f => {
            html += `<label>${f.label}</label>
                     <input type="${f.type}" id="${f.label}"><br><br>`;
        });
        html += `<button type="submit">Submit</button></form>`;
        document.getElementById("formContainer").innerHTML = html;
    }

    getFormData() {
        const data = {};
        this.fields.forEach(f => {
            data[f.label] = document.getElementById(f.label).value;
        });
        return data;
    }
}

const fb = new FormBuilder([
    {type: "text", label: "Username"},
    {type: "email", label: "Email"}
]);

fb.renderForm();

document.addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Form Data:", fb.getFormData());
});