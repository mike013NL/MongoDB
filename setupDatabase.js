const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'Recepten';
const collectionName = 'Recepten';

async function setupDatabase() {
  let client;
  try {
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║    RECEPTEN DATABASE SETUP                             ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('');
    
    console.log('🔗 Connecting to MongoDB...');
    client = new MongoClient(url);
    
    // Connect to the database
    await client.connect();
    console.log('✅ Connected to MongoDB successfully\n');
    
    // Select database
    const db = client.db(dbName);
    
    // Create collection with schema validation
    try {
      console.log(`📋 Creating collection "${collectionName}"...`);
      await db.createCollection(collectionName, {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            properties: {
              _id: {
                bsonType: 'objectId',
              },
              naam: {
                bsonType: 'string',
                description: 'De naam van het recept'
              },
              ingredienten: {
                bsonType: 'array',
                description: 'Array van ingrediënten met hoeveelheden',
                items: {
                  bsonType: 'object',
                  properties: {
                    naam: {
                      bsonType: 'string',
                      description: 'Naam van het ingrediënt'
                    },
                    hoeveelheid: {
                      bsonType: 'string',
                      description: 'Hoeveelheid van het ingrediënt'
                    }
                  }
                }
              }
            },
            required: ['naam', 'ingredienten']
          }
        }
      });
      console.log(`✅ Collection "${collectionName}" created with schema validation\n`);
    } catch (error) {
      if (error.errmsg && error.errmsg.includes('already exists')) {
        console.log(`✅ Collection "${collectionName}" already exists\n`);
      } else {
        throw error;
      }
    }
    
    // Insert a sample recipe to verify it works
    const sampleRecipe = {
      naam: 'Spaghetti Carbonara',
      ingredienten: [
        { naam: 'Spaghetti', hoeveelheid: '400g' },
        { naam: 'Eieren', hoeveelheid: '3 stuks' },
        { naam: 'Pancetta', hoeveelheid: '200g' },
        { naam: 'Parmezaan kaas', hoeveelheid: '100g' },
        { naam: 'Zwarte peper', hoeveelheid: '1 theelepel' }
      ]
    };
    
    const collection = db.collection(collectionName);
    console.log('📝 Inserting sample recipe...');
    const result = await collection.insertOne(sampleRecipe);
    console.log(`✅ Sample recipe inserted with ID: ${result.insertedId}\n`);
    
    // Display all recipes
    const recipes = await collection.find({}).toArray();
    
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║              ✅ SETUP COMPLETE!                        ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('');
    
    console.log('📊 Database Information:');
    console.log(`   Database: "${dbName}"`);
    console.log(`   Collection: "${collectionName}"`);
    console.log(`   Total Recipes: ${recipes.length}`);
    console.log('');
    
    console.log('📋 Collection Schema Fields:');
    console.log('   • _id               (ObjectId - Unique ID, auto-generated)');
    console.log('   • naam              (String - Recipe name, required)');
    console.log('   • ingredienten      (Array - Ingredients with quantities, required)');
    console.log('');
    
    console.log('📚 Sample Data Inserted:');
    console.log('');
    
    recipes.forEach((recipe, index) => {
      console.log(`   ${index + 1}. ${recipe.naam}`);
      console.log('      ID: ' + recipe._id);
      console.log('      Ingrediënten:');
      recipe.ingredienten.forEach(ing => {
        console.log(`        • ${ing.naam}: ${ing.hoeveelheid}`);
      });
      console.log('');
    });
    
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');
    console.log('🌐 Access Admin Interface:');
    console.log('   URL: http://127.0.0.1:8081/');
    console.log('   Username: admin');
    console.log('   Password: pass');
    console.log('');
    console.log('✅ Database is ready for use!');
    console.log('');
    
  } catch (error) {
    console.error('\n❌ Error during setup:');
    console.error('   ' + error.message);
    console.error('');
    
    if (error.message.includes('connect ECONNREFUSED')) {
      console.error('💡 Tip: Make sure MongoDB is running');
      console.error('   Start with: node start-mongod.js');
    }
    
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('✅ Connection closed');
      console.log('');
    }
  }
}

// Run the setup
console.log('\n🚀 Initializing Recepten Database...\n');
setupDatabase().catch(console.error);
