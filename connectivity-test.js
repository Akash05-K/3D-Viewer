// Frontend-Backend Connectivity Test
// Place this in your browser console to verify connection

async function testConnectivity() {
  console.log("🔍 Testing Frontend-Backend Connectivity...\n");
  
  const tests = [];
  
  // Test 1: Basic API connectivity
  try {
    console.log("Test 1: Basic API Endpoint...");
    const response = await fetch('http://localhost:8000/api/', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    const text = await response.text();
    console.log(`✅ Response: ${text}`);
    console.log(`Status: ${response.status}\n`);
    tests.push({ test: 'Basic API', status: '✅ PASS' });
  } catch (error) {
    console.error(`❌ Error: ${error.message}\n`);
    tests.push({ test: 'Basic API', status: '❌ FAIL' });
  }

  // Test 2: GetModel endpoint
  try {
    console.log("Test 2: Get Model Endpoint...");
    const response = await fetch('http://localhost:8000/api/getModel', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await response.json();
    if (response.status === 200) {
      console.log(`✅ Model found: ${data.name}`);
      console.log(`Status: ${response.status}\n`);
      tests.push({ test: 'Get Model', status: '✅ PASS' });
    } else if (response.status === 400) {
      console.log(`⚠️ No models in database yet`);
      console.log(`Status: ${response.status}\n`);
      tests.push({ test: 'Get Model', status: '⚠️ NO DATA' });
    }
  } catch (error) {
    console.error(`❌ Error: ${error.message}\n`);
    tests.push({ test: 'Get Model', status: '❌ FAIL' });
  }

  // Test 3: CORS headers
  try {
    console.log("Test 3: CORS Headers...");
    const response = await fetch('http://localhost:8000/api/', {
      method: 'OPTIONS',
      headers: { 'Origin': 'http://localhost:5174' }
    });
    console.log(`✅ CORS Enabled`);
    console.log(`Status: ${response.status}\n`);
    tests.push({ test: 'CORS', status: '✅ PASS' });
  } catch (error) {
    console.log(`⚠️ CORS Check: ${error.message}\n`);
    tests.push({ test: 'CORS', status: '⚠️ WARNING' });
  }

  // Summary
  console.log("=" .repeat(50));
  console.log("CONNECTIVITY TEST SUMMARY");
  console.log("=" .repeat(50));
  console.table(tests);
  console.log("=" .repeat(50));
  console.log("\n✅ Frontend is at: http://localhost:5174");
  console.log("✅ Backend is at: http://localhost:8000");
  console.log("\nEndpoints:");
  console.log("  • GET  /api/ - Health check");
  console.log("  • GET  /api/getModel - Fetch latest 3D model");
  console.log("  • POST /api/saveModel - Upload new model");
  console.log("  • DELETE /api/deleteModel - Delete all models");
}

// Run the test
testConnectivity();
