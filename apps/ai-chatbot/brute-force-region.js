const postgres = require('postgres');

const passwordEncoded = '34761234Huntley%21';
const projectRef = 'kukmshbkzlskyuacgzbo';

const regions = [
    'aws-0-us-east-1',
    'aws-0-us-west-1',
    'aws-0-eu-central-1',
    'aws-0-eu-west-1',
    'aws-0-eu-west-2',
    'aws-0-ap-southeast-1',
    'aws-0-ap-northeast-1',
    'aws-0-sa-east-1',
    'aws-0-ca-central-1',
    'aws-0-ap-south-1'
];

async function testConnection(region) {
    const url = `postgresql://postgres.${projectRef}:${passwordEncoded}@${region}.pooler.supabase.com:5432/postgres`;
    console.log(`Testing region: ${region}`);
    
    const sql = postgres(url, { connect_timeout: 3 });
    
    try {
        const result = await sql`SELECT 1 as test`;
        console.log(`✅ Success! Region is: ${region}`);
        return url;
    } catch (error) {
        // console.log(`❌ Failed (${region}): ${error.message}`);
        if (error.message.includes('Tenant or user not found')) {
             process.stdout.write('.');
        } else {
             console.log(`\n❌ Error (${region}): ${error.message}`);
        }
        return null;
    } finally {
        await sql.end();
    }
}

async function run() {
    console.log('Brute-forcing Supabase region...');
    for (const region of regions) {
        const url = await testConnection(region);
        if (url) {
            console.log(`\n\n🎉 Found correct connection string:`);
            console.log(url);
            console.log(`\nUpdate your .env.local with this URL.`);
            process.exit(0);
        }
    }
    console.log('\n\n❌ Could not find correct region.');
    process.exit(1);
}

run();

