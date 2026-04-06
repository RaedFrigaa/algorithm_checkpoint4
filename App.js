// ===============================
// Queue Class (FIFO)
// ===============================
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element); // Add to end
  }

  dequeue() {
    if (this.isEmpty()) return "Queue is empty";
    return this.items.shift(); // Remove from front
  }

  peek() {
    if (this.isEmpty()) return "Queue is empty";
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  printQueue() {
    return this.items
      .map((job) => `${job.name} (${job.pages} pages)`)
      .join(" -> ");
  }
}

// ===============================
// Printer Queue Class
// ===============================
class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  // Add a print job
  addJob(name, pages) {
    const job = { name, pages };
    console.log(`Added job: ${name} (${pages} pages)`);
    this.queue.enqueue(job);
  }

  // Process next job
  processJob() {
    if (this.queue.isEmpty()) {
      console.log("No jobs to process.");
      return;
    }

    const job = this.queue.dequeue();
    console.log(`Processing: ${job.name} (${job.pages} pages)...`);
  }

  // View next job
  peekJob() {
    const job = this.queue.peek();
    if (typeof job === "string") {
      console.log(job);
    } else {
      console.log(`Next job: ${job.name} (${job.pages} pages)`);
    }
  }

  // Display queue
  showQueue() {
    if (this.queue.isEmpty()) {
      console.log("Queue is empty.");
    } else {
      console.log("Current Queue:");
      console.log(this.queue.printQueue());
    }
  }
}

// ===============================
// TESTING THE SYSTEM
// ===============================
function testPrinterQueue() {
  const printer = new PrinterQueue();

  console.log("\n=== Adding Jobs ===");
  printer.addJob("Alice", 5);
  printer.addJob("Bob", 10);
  printer.addJob("Charlie", 3);

  console.log("\n=== Current Queue ===");
  printer.showQueue();

  console.log("\n=== Peek Next Job ===");
  printer.peekJob();

  console.log("\n=== Processing Jobs ===");
  printer.processJob();
  printer.processJob();

  console.log("\n=== Queue After Processing ===");
  printer.showQueue();

  console.log("\n=== Processing Remaining Jobs ===");
  printer.processJob();
  printer.processJob(); // Edge case (empty queue)

  console.log("\n=== Final Queue ===");
  printer.showQueue();
}

// Run test
testPrinterQueue();
