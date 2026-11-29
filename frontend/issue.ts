const pageTitle = document.querySelector<HTMLTitleElement>("title")!;
const issueTitle = document.querySelector<HTMLHeadingElement>("#issue-title")!;
const statusMsg = document.querySelector<HTMLParagraphElement>("#status")!;

const saveForm = document.querySelector<HTMLFormElement>("#save-issue")!;
const inputTitle = document.querySelector<HTMLInputElement>("#new-title")!;
const textDescription = document.querySelector<HTMLTextAreaElement>("#new-description")!;
const chkBoxCompleted = document.querySelector<HTMLInputElement>('#completed[type="checkbox"]')!;
const btnSave = document.querySelector<HTMLButtonElement>('#save-btn[type="submit"]')!;
const saveMsg = document.querySelector<HTMLParagraphElement>("#save-message")!;

const btnDelete = document.querySelector<HTMLButtonElement>("#delete-btn")!;
const deleteMsg = document.querySelector<HTMLParagraphElement>("#delete-message")!;

interface Issue {
  title: string;
  description: string | null;
  completed: boolean;
}

async function getIdParam() : Promise<string | null> {
    // Read issue id from url
    const url = new URL(document.location.href);
    const issueId = url.searchParams.get("id");
    
    if (issueId?.match(/^\d+$/)) return issueId;

    statusMsg.textContent = "No issue selected.";
    pageTitle.textContent = "Hobby Tracker - Not Selected";

    return null;
}

btnDelete.addEventListener("click", async (_event) => {
    const issueId = await getIdParam();
    if (issueId === null) return;

    if (!window.confirm("Are you sure you want to delete this issue?")) {
        return;
    }

    btnDelete.disabled = true;
    btnSave.disabled = true;
    deleteMsg.textContent = "Deleting...";

    try {
        const response = await fetch(`/api/issues/${issueId}`, {
            method: "DELETE",
        });
        
        if (!response.ok) {
            if (response.status == 404) {
                window.location.reload();
            }
            const problem = await response.json();
            throw new Error(problem.error ?? `HTTP ${response.status}`);
        }

        window.location.href = "/static/issues.html";
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        deleteMsg.textContent = detail;
    } finally {
        btnDelete.disabled = false;
        btnSave.disabled = false;
    }
})

saveForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const issueId = await getIdParam();
    if (issueId === null) return;

    btnSave.disabled = true;
    btnDelete.disabled = true;
    saveMsg.textContent = "Saving...";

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
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        saveMsg.textContent = detail;
    } finally {
        btnSave.disabled = false;
        btnDelete.disabled = false;
    }
});

async function displayIssue() {
    statusMsg.textContent = "Loading...";
    const issueId = await getIdParam();
    if (issueId === null) return;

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
        const data: Issue = await response.json();

        pageTitle.textContent = "Hobby Tracker - " + data.title;
        issueTitle.textContent = data.title;
        inputTitle.value = data.title;
        textDescription.value = data.description ?? "";
        chkBoxCompleted.checked = data.completed;

        statusMsg.textContent = "";
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        statusMsg.textContent = `Could not load issue: ${detail}`;
        pageTitle.textContent = "Hobby Tracker - Error";
    }
}

displayIssue();
