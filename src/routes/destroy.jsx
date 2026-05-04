import { redirect } from "react-router-dom";
import { deleteContact } from "../contacts";

export async function action({ params }) {
    // param is the { contactId: xxxxx }, retrieved from the URL
    await deleteContact(params.contactId);
    return redirect("/");
}
