All points are grounded in the meeting transcript and discussion outcomes.

## ✅ Core UX Structure Decisions

### 1. **Strict Separation Between Documents and Transactions**

*   The UX must **clearly separate “Document Definition” flows from “Transaction Definition” flows**.
*   Users should never mix document creation concepts inside a transaction screen.
*   Documents are defined first; transactions reference them later.

### 2. **Two Independent UX Paths (Two Tracks)**

*   **Track 1:** Document Definition (Document → Templates → Fields → Zones)
*   **Track 2:** Transaction Definition (Transaction → Parties → Linked Documents → Rules)
*   Each track has its **own dashboard/list view** and its own creation flow.

## ✅ Document Definition UX Decisions

### 3. **Document Definition Is the UX Entry Point**

*   Users always start by defining documents before anything else.
*   UX flow:
    1.  Define Document (name, type, ...),  Define all Fields (metadata)
    2.  Doc Templates - list all doc Templates - One document can have multip templates
    3.  Template Definition (either OCR Zones for structured docs or LLM prompting for unstructered doc) for each template
    4.  Tagging of Documents
*   Transactions only consume already-defined documents.

### 4. **Templates Support Multiple Variants per Document**

*   A single document can have **multiple templates**.
*   Each template can define **its own zones**. for structure documents/templates
*   Each Template can define **its own fileds by prompting** for unstructured docs/templtes 
*   One Templates must be belong of one document only.

### 5. **Cloning Is a First-Class UX Feature**

*   Users must be able to:
    *   Clone an existing transaction.
    *   Clone an existing document
*   This avoids redefinition and speeds up setup (e.g., Passport → Emirates ID have similar field definitions, New Vehicle Transaction is similar to Sale of New Vehicle Transaction).

### 6. **Document Settings Are Editable in Context**

*   Editing a document should be possible:
    *   From the document list
    *   From settings inside a transaction context
*   Editing opens a **full document definition screen** with all editable secitons, not a wizard Ux approach like the one we used in the definition, all sections must be presnt in one screen floating from up to down showing all the editable sections).

### 7. **Field Mapping Happens at the Document Level**

*   Field definition and mapping are part of document definition.
*   Field mapping happen during the template OCR Zone Definition
*   The UX must **not require remapping fields inside transactions**.
*   Transactions consume already-mapped document fields directly.

## ✅ Transaction UX Decisions

### 8. **Transaction Creation Is Step-Based and Guided**

*   Transaction UX follows a **clear, guided flow**:
    1.  Basic info (name, description, status)
    2.  Parties definition
    3.  Document selection
    4.  Rules and actions
*   The UX must prevent users from “getting lost.”, the current UX is approved.

### 9. **Transactions Link Documents, They Don’t Redefine Them**

*   Transactions **only select documents**.
*   No redefining fields, zones, or templates inside transactions.
*   Documents are treated as **immutable inputs** inside a transaction.
*   current Ux is approved

### 10. **Party Definition Comes Before Rules**

*   Users must define parties (buyer, seller, applicant, etc.) before rules.
*   Rules depend on parties and documents, not the other way around.

## ✅ Rules & Tage UX New Menu Item

### 11. **Rules & Tags combined under one menu option **

*   combine the Ux of the Rules and the Tagging of documents in this menu option.
*   Rules & Doc Tags must also exist in a separate menu option and user can access them indipendantly from the Transaction or the document section 
*   This UX style was explicitly approved and praised.

### 12. **Rules Are Business-Oriented, Not Technical**

*   Rule language and labels must be **business-first**, not engineering-first.
*   Avoid exposing low-level technical constructs to users.

### 13. **Transactions Support Draft, Test, and Publish States**

*   Transactions and rules must support:
    *   Draft
    *   Test
    *   Publish
*   Versioning and lifecycle visibility are required in the UX.

## ✅ Usability & Visual Design Decisions

### 14. **UX Must Be Optimized for Business Users**

*   No “empty canvas” or developer-style experiences.
*   Screens must be informative, structured, and immediately actionable.
*   Fewer clicks, clearer defaults.

### 15. **Consistent Visual Language**

*   Use:
    *   **IDP-style configuration UX** for documents, templates, and zones
    *   **Workflow-style UX** for rules
*   Visual consistency across all screens is mandatory.

### 16. **Contextual Editing Over Long Navigation**

*   Users should edit things **in context** where possible.
*   Avoid forcing users to navigate away to multiple disconnected screens.


### 17. **No Over-Engineering the UX**

* current implementaiton is approved  
* it Avoid excessive abstract layers or unnecessary complexity.
*   current UX feel powerful but simple, not academic.
a **“Do / Don’t” UX checklist** for the team
