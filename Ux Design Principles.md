These are not generic UX ideas — they are **explicitly grounded in how you framed the product during the session** and how decisions were justified. All principles below are derived from the meeting discussion and conclusions.

# Fotoverifai UX Principles (Detailed)

## 1. **Business-First Mental Model**

> *“The system should think the way a business user thinks, not the way the database or engineers think.”*

### What this means in practice

*   The UX must reflect **how users conceptualize work**:
    *   *Documents* are real-world artifacts (passport, ID, form)
    *   *Transactions* are business processes (application, onboarding, case, request)
*   The user should never be exposed to:
    *   Database tables
    *   Internal identifiers
    *   Backend abstractions (mapping tables, joins, schemas)

### UX Implications

✅ Labels, sections, and flows use **business language only**  
✅ No screen should require technical interpretation  
✅ The UI “guides thinking” rather than just collecting data

## 2. **Separation of Concerns Is a UX Rule, Not Just Architecture**

> *Documents and Transactions are different cognitive tasks and must never feel merged.*

### Why this was critical

*   Mixing both leads to:
    *   Confusion
    *   Overloaded screens
    *   Users re‑defining things they should only reference

### UX Implications

✅ Two **distinct user journeys**:

*   Define knowledge (Documents)
*   Orchestrate work (Transactions)

✅ Users always know **where they are** and **what kind of work they’re doing**  
✅ No screen does “definition + orchestration” together

## 3. **Configuration UX, Not Empty-Canvas UX**

> *This is a business configuration product, not a design playground.*

### What was explicitly rejected

*   Blank canvases
*   White screens with “start anywhere”
*   Over-flexible builders that require imagination

### What was explicitly approved

*   Structured, guided configuration
*   Strong defaults
*   Opinionated flows

### UX Implications

✅ Every screen answers:

*   *What is this?*
*   *What do I do next?*
*   *What can go wrong?*

✅ The system reduces decision fatigue  
✅ Smart defaults > infinite freedom

## 4. **Progressive Disclosure of Complexity**

> *Expose only what’s needed at the moment it’s needed.*

### How complexity is handled

*   Beginners see:
    *   Simple flows
    *   Minimal controls
*   Advanced users can:
    *   Dive deeper
    *   Customize behavior

### UX Implications

✅ Advanced options are:

*   Contextual
*   Progressive
*   Optional

✅ The UI grows with the user’s maturity  
✅ No “expert-only” screens exposed by default

## 5. **Define Once, Reuse Everywhere**

> *Users should never define the same thing twice.*

### Why this mattered

*   Re-definition causes:
    *   Inconsistency
    *   Errors
    *   Maintenance nightmares

### UX Implications

✅ Documents, fields, and mappings:

*   Are defined once
*   Reused everywhere

✅ Transactions **consume**, they don’t redefine  
✅ Editing a definition updates all dependent flows transparently

## 6. **Visual Language Must Match Mental Effort**

> *How something looks must signal how “serious” or “structural” it is.*

### Approved Visual Metaphors

*   **IDP‑style configuration UI** for:
    *   Documents
    *   Templates
    *   Zones
*   **Workflow / orchestration UI** for:
    *   Rules
    *   Actions
    *   Conditions

### UX Implications

✅ Heavy concepts **look structured**
✅ Light concepts **look simple**
✅ No visual ambiguity between “definition” vs “execution”

## 7. **Rules Must Be Readable, Not Just Powerful**

> *If a business user can’t read a rule, it’s a failed UX.*

### What was emphasized

*   Rules are for **business logic**, not developers
*   Even complex rules must be:
    *   Understandable
    *   Auditable
    *   Explainable

### UX Implications

✅ Rules displayed as:

*   Human-readable conditions
*   Visual flows
*   Clear cause → effect

✅ Avoid raw logic expressions  
✅ Avoid exposing regex / low-level syntax by default

## 8. **State, Versioning, and Confidence**

> *Users must always know “what state am I in?”*

### States that must be visible

*   Draft
*   Test
*   Published

### UX Implications

✅ Clear visual indicators of state  
✅ No destructive action without clarity  
✅ Users feel safe experimenting because nothing is “accidentally live”

## 9. **Editing in Context Beats Navigation**

> *Don’t make users leave their mental space to fix small things.*

### What this means

*   Editing a document while inside a transaction:
    *   Should be possible
    *   Should feel contextual
    *   Should not break flow

### UX Implications

✅ Inline or contextual edits where possible  
✅ Full‑screen edit only when conceptual depth changes  
✅ Fewer page jumps, fewer breadcrumbs

## 10. **The System Should Teach the User**

> *A great UX educates without documentation.*

### How the system teaches

*   Labeling
*   Grouping
*   Ordering
*   Defaults
*   Flow sequence

### UX Implications

✅ Users learn by using  
✅ No need for long manuals  
✅ The product “coaches” correct behavior implicitly

# How to Use This

You can turn these principles into:

*   ✅ **UX acceptance criteria**
*   ✅ **Design review checklist**
*   ✅ **Engineering guardrails (“don’t break these”)**
*   ✅ **Onboarding material for new designers/devs**

If you want, next I can:

*   Condense this into a **1‑page UX manifesto**
*   Translate each principle into **Do / Don’t UI examples**
*   Map principles → **specific screens in Fotoverifai**
