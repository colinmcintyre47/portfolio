// Personal / school projects. Every claim and every code excerpt below was checked
// against the public repos (Dec 20, 2026). Excerpts are copied from the repo; where
// lines were cut, the excerpt says so in `note`.

export const projects = [
  {
    title: "RunSync",
    slug: "runsync",
    metaDescription:
      "RunSync: a Strava-connected training app by Colin McIntyre. ASP.NET Core 9, EF Core, MySQL, React + TypeScript.",
    shortDescription:
      "Connects to Strava and builds a week-by-week race plan, then tracks your real runs against it.",
    whatItDoes:
      "RunSync connects to your Strava account, pulls your run history, and builds a week-by-week plan for a 5K, 10K, half marathon, or marathon. As you run, it matches each activity to the plan so you can see planned versus actual mileage.",
    role: "Solo project. I designed and built the API, the data model, the plan engine, and the React front end.",
    tech: ["C#", "ASP.NET Core 9", "EF Core", "MySQL", "React 18", "TypeScript", "Vite", "Tailwind CSS", "xUnit", "Moq"],
    // Resume v5 and this page both list only RDS + Secrets Manager. The RunSync README says
    // the API runs on Elastic Beanstalk with the frontend on Netlify. If it moves to ECS,
    // update the README first, then this line and the resume.
    deployment: "Production data lives in MySQL on AWS RDS, and secrets come from AWS Secrets Manager.",
    decisions: [
      "Each user brings their own Strava API app. Client secrets are encrypted with AES-256-GCM and never returned by the API.",
      "The OAuth state parameter is a short-lived HMAC-signed token, so the callback needs no server-side session.",
      "Activity sync pages through Strava 200 runs at a time and refreshes the access token when it is within a minute of expiring.",
      "The plan engine covers 12 goal and fitness combinations: 10% weekly build, a cutback every 4th week, then a two-week taper.",
      "Runs are matched to plan days through a date-keyed dictionary with a one-day tolerance for moved runs.",
    ],
    repos: [{ label: "GitHub repo", href: "https://github.com/colinmcintyre47/RunSync" }],
    demo: null,
    cardImg: "/img/runSyncHomePage-sm.webp",
    screenshots: [
      { src: "/img/runSyncHomePage.webp", thumb: "/img/runSyncHomePage-sm.webp", caption: "Dashboard with weekly log" },
      { src: "/img/runSyncPlan.webp", thumb: "/img/runSyncPlan-sm.webp", caption: "Training plan week view" },
      { src: "/img/runSyncDetails.webp", thumb: "/img/runSyncDetails-sm.webp", caption: "Run detail" },
      { src: "/img/runSyncGoalSetup.webp", thumb: "/img/runSyncGoalSetup-sm.webp", caption: "Goal setup" },
      { src: "/img/runSyncLogin.webp", thumb: "/img/runSyncLogin-sm.webp", caption: "Login page" },
    ],
    code: [
      {
        label: "Weekly mileage progression",
        file: "backend/RunSync.Api/Services/TrainingPlanService.cs",
        description:
          "Mileage builds 10% a week, drops 20% every 4th week to recover, and is capped relative to the peak long run. The last two weeks taper to 65% and 40% of peak.",
        snippet: `private static float[] BuildWeeklyMiles(float current, float minWeekly, float peakLong, int planWeeks)
{
    float maxWeekly = peakLong / 0.30f;
    float start     = MathF.Max(MathF.Max(current, minWeekly * 0.60f), 8f);
    float peak      = 0f;

    var targets = new float[planWeeks];
    targets[0] = start;

    for (int i = 1; i < planWeeks - 2; i++)
    {
        targets[i] = IsCutbackWeek(i + 1)
            ? targets[i - 1] * 0.80f
            : MathF.Min(targets[i - 1] * 1.10f, maxWeekly);
        peak = MathF.Max(peak, targets[i]);
    }

    if (peak == 0) peak = targets[^3];

    // Taper
    targets[^2] = MathF.Round(peak * 0.65f, 1);
    targets[^1] = MathF.Round(peak * 0.40f, 1);  // race week

    return targets.Select(t => MathF.Round(t, 1)).ToArray();
}`,
      },
      // TODO(Colin): once you push branch fix/oauth-state-signing to the RunSync repo
      // (local copy: C:\Users\chedd\Projects\RunSync), delete `hidden: true` so this shows.
      // It must match what's on GitHub, so don't un-hide it before the push.
      {
        hidden: true,
        label: "Signed OAuth state token",
        file: "backend/RunSync.Api/Services/StravaService.cs",
        description:
          "The state parameter is an HMAC-signed token that expires in 10 minutes. It uses its own key (no fallback), and the signature check is constant-time.",
        note: "Excerpt: payload parsing and expiry check trimmed.",
        snippet: `private string GenerateStateToken(int userId)
{
    byte[] key = GetStateSigningKey();
    string payload = $"{userId}:{DateTimeOffset.UtcNow.AddMinutes(10).ToUnixTimeSeconds()}";
    string signature = Convert.ToBase64String(
        HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(payload)));
    return Convert.ToBase64String(Encoding.UTF8.GetBytes($"{payload}.{signature}"));
}

private byte[] GetStateSigningKey()
{
    string? key = _configuration["OAuthState:SigningKey"];
    if (string.IsNullOrWhiteSpace(key) || key.Length < 32)
        throw new InvalidOperationException(
            "OAuth state signing key 'OAuthState:SigningKey' is missing or shorter than 32 characters.");
    return Encoding.UTF8.GetBytes(key);
}

// in ValidateAndExtractUserIdFromState, after the payload and expiry checks:
byte[] expectedSig = HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(parts[0]));
byte[] providedSig = Convert.FromBase64String(parts[1]);

return CryptographicOperations.FixedTimeEquals(expectedSig, providedSig);`,
      },
    ],
  },
  {
    title: "Automated Expense Tracker",
    slug: "automated-expense-tracker",
    metaDescription:
      "Automated Expense Tracker by Colin McIntyre: bank statement import, rule-based categorization, and budgets. ASP.NET Core 9, MySQL, React + TypeScript.",
    shortDescription:
      "Imports bank statements, categorizes every transaction, and tracks spending against budgets.",
    whatItDoes:
      "You upload a PNC bank statement as a CSV or PDF. The app parses it, skips rows you've already imported, sorts each transaction into a category with keyword rules, and shows spending against your per-category budgets.",
    role: "Solo project. I built the ASP.NET Core API, the MySQL schema, and the React front end.",
    tech: ["C#", "ASP.NET Core 9", "EF Core", "MySQL", "React 18", "TypeScript", "Vite", "Recharts", "xUnit", "Moq"],
    decisions: [
      "A parser factory picks a CSV or PDF parser per bank, so adding a bank means adding one class.",
      "Duplicate detection: a SHA-256 hash of user, date, amount, and description, backed by a unique index.",
      "A rule engine maps 122 merchant keywords to 15 default categories, with an Uncategorized fallback.",
      "Data is scoped to the user ID from the JWT, and services sit behind interfaces tested with xUnit and Moq.",
    ],
    limitations: [
      "Two identical charges on the same day, like two coffees at the same shop, hash the same, so the second is skipped. Fix: add each row's position within its day to the hash.",
      "The import loop checks each row's hash with its own query. I'd load the batch's existing hashes in one query.",
    ],
    repos: [{ label: "GitHub repo", href: "https://github.com/colinmcintyre47/expenseTracker" }],
    demo: null,
    cardImg: "/img/expenseDash-sm.webp",
    screenshots: [
      { src: "/img/expenseDash.webp", thumb: "/img/expenseDash-sm.webp", caption: "Dashboard overview" },
      { src: "/img/expenseTrans.webp", thumb: "/img/expenseTrans-sm.webp", caption: "Transaction list" },
      { src: "/img/expenseUpload.webp", thumb: "/img/expenseUpload-sm.webp", caption: "Statement import" },
      { src: "/img/expenseBudgets.webp", thumb: "/img/expenseBudgets-sm.webp", caption: "Budget tracking" },
      { src: "/img/expenseAnal.webp", thumb: "/img/expenseAnal-sm.webp", caption: "Spending analytics" },
    ],
    code: [
      {
        label: "Duplicate-safe import hash",
        file: "backend/ExpenseTracker.API/Helpers/HashHelper.cs + Data/AppDbContext.cs",
        description:
          "Each row is reduced to a canonical string and hashed. The unique index means the database, not just app code, refuses a duplicate import.",
        note: "Excerpt: XML doc comments trimmed.",
        snippet: `public static string GenerateTransactionHash(int userId, DateTime date, decimal amount, string description)
{
    // Combine the fields into a stable, canonical string
    // Format is chosen to be unambiguous — colons separate fields
    var input = $"{userId}:{date:yyyy-MM-dd}:{amount:F2}:{description.Trim().ToLowerInvariant()}";

    // Compute SHA-256 and convert to lowercase hex
    var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(input));
    return Convert.ToHexString(bytes).ToLowerInvariant();
}

// AppDbContext.OnModelCreating
// ImportHash must be unique to prevent duplicate imports
entity.HasIndex(t => t.ImportHash).IsUnique();
entity.Property(t => t.ImportHash).HasMaxLength(64).IsRequired();`,
      },
    ],
  },
  {
    title: "Capstone Degree Planner",
    slug: "capstone-scheduler",
    metaDescription:
      "Capstone degree planner by Colin McIntyre: drag-and-drop four-year course planning. Angular, Angular CDK, Node.js, Hapi.js, MySQL.",
    shortDescription:
      "A drag-and-drop four-year course planner for Miami University CS students.",
    whatItDoes:
      "A four-year degree planner built for my Miami University capstone. You drag courses from the catalog into Fall, Winter, Spring, and Summer terms across four years, then save the plan with your name, major, and catalog year.",
    // TODO(Colin): was the capstone a team project? If so, say who did what here
    // (both repos only show your commits, so this currently says you built both).
    role: "I built the Angular front end and the Hapi.js API in these two repos.",
    tech: ["Angular 15", "Angular CDK", "Angular Material", "TypeScript", "Node.js", "Hapi.js", "MySQL"],
    decisions: [
      "Used Angular CDK drag-and-drop with 17 connected drop lists: the course catalog plus 16 terms.",
      "A tooltip directive marks each catalog course as CS core or elective on hover.",
      "The Hapi.js API uses parameterized MySQL queries, never string-built SQL.",
      "A saved plan stores its course list as a JSON column, so one row holds a whole plan.",
    ],
    repos: [
      { label: "Frontend repo", href: "https://github.com/colinmcintyre47/capstonesScheduler-frontend" },
      { label: "Backend repo", href: "https://github.com/colinmcintyre47/capstonesScheduler-backend" },
    ],
    demo: null,
    cardImg: "/img/guiiworking-sm.webp",
    screenshots: [{ src: "/img/guiiworking.webp", thumb: "/img/guiiworking-sm.webp", caption: "Planner with courses dragged into terms" }],
    code: [
      {
        label: "Drag-and-drop handler",
        file: "src/app/app.component.ts (frontend)",
        description:
          "Angular CDK calls drop() on every move. Reordering stays inside a term; moving to another term transfers the course and records it on the student's plan.",
        note: "Excerpt: debug logging and the per-term if/else chain removed.",
        language: "typescript",
        snippet: `drop(event: CdkDragDrop<string[]>) {
  if (event.previousContainer === event.container) {
    moveItemInArray(
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );
  } else {
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    this.student_classes.push(event.container.data[event.currentIndex]);
    // ...
  }
}`,
      },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
