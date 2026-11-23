"use strict";
const pageTitle = document.querySelector("title");
const issueTitle = document.querySelector("#issue-title");
const statusMsg = document.querySelector("#status");
const saveForm = document.querySelector("#save-issue");
const inputTitle = document.querySelector("#new-title");
const textDescription = document.querySelector("#new-description");
const chkBoxCompleted = document.querySelector('#completed[type="checkbox"]');
const btnSubmit = document.querySelector('#save-btn[type="submit"]');
const saveMsg = document.querySelector("#save-message");
async function getIdParam() {
    // Read issue id from url
    const url = new URL(document.location.href);
    const issueId = url.searchParams.get("id");
    if (issueId?.match(/^\d+$/))
        return issueId;
    statusMsg.textContent = "No issue selected.";
    pageTitle.textContent = "Hobby Tracker - Not Selected";
    return null;
}
saveForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    btnSubmit.disabled = true;
    saveMsg.textContent = "Saving...";
    const issueId = await getIdParam();
    if (issueId === null)
        return;
    try {
        const response = await fetch(`/api/issues/${issueId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                title: inputTitle.value,
                description: textDescription.value || null,
                completed: chkBoxCompleted.checked,
            })
        });
        if (!response.ok) {
            const problem = await response.json();
            throw new Error(problem.error ?? `HTTP ${response.status}`);
        }
        saveForm.reset();
        await displayIssue();
        saveMsg.textContent = "Issue saved.";
    }
    catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        saveMsg.textContent = detail;
    }
    finally {
        btnSubmit.disabled = false;
    }
});
async function displayIssue() {
    saveForm.hidden = true;
    statusMsg.textContent = "Loading...";
    const issueId = await getIdParam();
    if (issueId === null)
        return;
    try {
        const response = await fetch("/api/issues/" + issueId);
        if (!response.ok) {
            if (response.status == 404) {
                statusMsg.textContent = "Issue not found.";
                pageTitle.textContent = "Hobby Tracker - Not Found";
                return;
            }
            throw new Error(`HTTP ${response.status}`);
        }
        saveForm.hidden = false;
        const data = await response.json();
        pageTitle.textContent = "Hobby Tracker - " + data.title;
        issueTitle.textContent = data.title;
        inputTitle.value = data.title;
        textDescription.value = data.description ?? "";
        chkBoxCompleted.checked = data.completed;
        statusMsg.textContent = "";
    }
    catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        statusMsg.textContent = `Could not load issue: ${detail}`;
        pageTitle.textContent = "Hobby Tracker - Error";
    }
}
displayIssue();
//# sourceMappingURL=issue.js.map