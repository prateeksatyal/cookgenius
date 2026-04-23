const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// The collection path replacements
code = code.replace(
  "const rQuery = query(collection(db, 'recipes'), where('householdId', '==', hDoc.id));",
  "const rQuery = query(collection(db, 'households', hDoc.id, 'recipes'));"
);

code = code.replace(
  "const rQuery = query(collection(db, 'recipes'), where('householdId', '==', hDoc.id));",
  "const rQuery = query(collection(db, 'households', hDoc.id, 'recipes'));"
);

code = code.replace(
  "const rQuery = query(collection(db, 'recipes'), where('householdId', '==', householdId));",
  "const rQuery = query(collection(db, 'households', householdId, 'recipes'));"
);

code = code.replace(
  "await addDoc(collection(db, 'recipes')",
  "await addDoc(collection(db, 'households', docRef.id, 'recipes')"
); // wait, this is inside Add stock recipes

code = code.replace(
  "await addDoc(collection(db, 'recipes')",
  "await addDoc(collection(db, 'households', selectedHousehold.id, 'recipes')"
); // wait, this is inside handleSaveRecipe

// Fix doc references
code = code.replace(
  "await deleteDoc(doc(db, 'recipes', rDoc.id));",
  "await deleteDoc(doc(db, 'households', hDoc.id, 'recipes', rDoc.id));"
);

code = code.replace(
  "await deleteDoc(doc(db, 'recipes', rDoc.id));",
  "await deleteDoc(doc(db, 'households', hDoc.id, 'recipes', rDoc.id));"
);

code = code.replace(
  "await deleteDoc(doc(db, 'recipes', rDoc.id));",
  "await deleteDoc(doc(db, 'households', householdId, 'recipes', rDoc.id));"
);

code = code.replace(
  "await updateDoc(doc(db, 'recipes', editingRecipe.id), {",
  "await updateDoc(doc(db, 'households', selectedHousehold.id, 'recipes', editingRecipe.id), {"
);

code = code.replace(
  "await deleteDoc(doc(db, 'recipes', id));",
  "await deleteDoc(doc(db, 'households', selectedHousehold.id, 'recipes', id));"
);

fs.writeFileSync('src/App.tsx', code, 'utf8');
