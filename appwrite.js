// Public Appwrite client configuration. Never put an API key in browser code.
(function () {
  if (!window.Appwrite) {
    console.error("Appwrite SDK failed to load.");
    return;
  }
  const client = new Appwrite.Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("6b1aef7000327f7dc1f8");

  window.BazarAppwrite = {
    client,
    account: new Appwrite.Account(client),
    storage: new Appwrite.Storage(client),
    tablesDB: new Appwrite.TablesDB(client),
    ID: Appwrite.ID,
    databaseId: "6b1af0bb00150072dfef",
    listingsTableId: "6b1af9c3002757bb638b",
    bucketId: "6b1b9c5000055143a2c2"
  };
})();
