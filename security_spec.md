// Data Invariants
// 1. A household can only be created by an authenticated user, who becomes the owner and admin.
// 2. Members can be added/removed by the household owner.
// 3. Recipes must belong to a valid household where the user is an admin or member.
// 4. Recipes cannot be altered by viewers.
// 5. Types must be strictly enforced.

// The "Dirty Dozen" Payloads: (To be tested in firestore.rules.test.ts)
// 1. Create household with unverified email.
// 2. Create household with missing ownerId.
// 3. Spoffing ownerId on household creation.
// 4. Shadow update to add a member via ghost field on household.
// 5. Non-owner removing another member.
// 6. Member updating their own role to admin.
// 7. Viewer attempting to create a recipe.
// 8. Recipe array size exhaust ("Denial of wallet").
// 9. Modifying recipe's householdId after creation.
// 10. Blanket read of households.
// 11. Creating a user profile for a different UID.
// 12. Deleting a household when not the owner.
