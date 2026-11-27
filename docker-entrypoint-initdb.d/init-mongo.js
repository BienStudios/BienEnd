// @ts-check

/** @type {Array<string>} */
const envLines = cat('/proc/self/environ').split('\0');

/** @type {Record<string, string>} */
const env = {};

for (const line of envLines) {
    const idx = line.indexOf('=');

    if (idx !== -1)
        env[line.slice(0, idx)] = line.slice(idx +1);

}

const prodDbName = env.MONGO_DATA_NAME || 'bienstudios_mdb';
const testDbName = `${prodDbName}_test`;

const userProd = env.MONGO_USER_PROD || 'admin';
const passProd = env.MONGO_PASS_PROD || 'admin';
const userTest = env.MONGO_USER_TEST || 'test_admin';
const passTest = env.MONGO_PASS_TEST || 'test_admin';

const prodDb = db.getSiblingDB(prodDbName);
const testDb = db.getSiblingDB(testDbName);

// check collections
if (!prodDb.getCollectionNames().includes('init_check'))
    prodDb.createCollection('init_check');

if (!testDb.getCollectionNames().includes('init_check'))
    testDb.createCollection('init_check');

// testUser can read production without modify.
if (userTest && passTest) {
    const existingTestUser = testDb.getUser(userTest);
    const testRoles = [
        { role: 'readWrite', db: testDbName },
        { role: 'read', db: prodDbName }
    ];

    if (!existingTestUser)
        testDb.createUser({
            user: userTest,
            pwd: passTest,
            roles: testRoles
        });
    else testDb.updateUser(userTest, {
        pwd: passTest,
        roles: testRoles
    });
}

const adminDb = db.getSiblingDB('admin');
if (
    userProd && passProd
    && !adminDb.getUser(userProd)
) {
    const existingProdUser = prodDb.getUser(userProd);
    const prodRoles = [
        { role: 'dbOwner', db: prodDbName },
        { role: 'dbOwner', db: testDbName }
    ];

    if (!existingProdUser)
        prodDb.createUser({
            user: userProd,
            pwd: passProd,
            roles: prodRoles
        });
    else prodDb.updateUser(userProd, {
        pwd: passProd,
        roles: prodRoles
    });
}
