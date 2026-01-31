import { Reporter, FullConfig, Suite, TestCase, TestResult, FullResult } from '@playwright/test/reporter';

class MyCustomReporter implements Reporter {
    onBegin(config: FullConfig, suite: Suite) {
        console.log(`\n🚀 Starting Suite: ${suite.allTests().length} tests total`);
    }

    onTestBegin(test: TestCase, result: TestResult) {
        console.log(`  🔍 Running: ${test.title}`);
    }

    onTestEnd(test: TestCase, result: TestResult) {
        if (result.status === 'passed') {
            console.log(`  ✅ Passed: ${test.title}`);
        } else {
            console.log(`  ❌ Failed: ${test.title} - ${result.error?.message}`);
        }
    }

    onEnd(result: FullResult) {
        console.log(`\n🏁 Test Run Finished with status: ${result.status.toUpperCase()}`);
    }
}

export default MyCustomReporter;
