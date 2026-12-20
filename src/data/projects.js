export const projects = [
  {
    title: "RunSync",
    slug: "runsync",
    shortDescription:
      "A Strava-connected training app that builds you a personalized race plan.",
    description:
      "A training app that connects to your Strava account, pulls your full run history, and builds a week-by-week race plan based on your goal, fitness level, and race date. It tracks your actual runs against the plan as you go and shows coaching tips on rest days. I built the backend in ASP.NET Core 9 and the frontend in React 18 with TypeScript.",
    tech: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "C# ASP.NET Core 9", "EF Core", "MySQL", "JWT", "Strava API"],
    features: [
      "Full Strava OAuth 2.0 integration with CSRF-protected state tokens using HMAC-SHA256, no server-side session needed",
      "Automatic token refresh that happens before every Strava API call without the user ever noticing",
      "Paginated activity sync that pulls Strava data in 200-record pages and upserts cleanly without creating duplicates",
      "Training plan engine that covers 12 goal and fitness combinations with 10% weekly mileage increases and built-in cutback weeks",
      "Base, Build, Peak, and Taper periodization with different workout types and HR/pace guidance assigned per phase",
      "Activity matching with a 1-day tolerance, using a date-keyed dictionary for O(1) lookups against the training schedule",
      "Interface-based service layer with dependency injection across all major services so everything is independently testable",
      "Global error handling middleware that returns RFC 7807 problem details, plus JWT RS256 auth with clock-skew protection",
    ],
    repoFront: "https://github.com/colinmcintyre47/RunSync",
    repoBack: null,
    img: "/runSyncLogin.png",
    screenshots: [
      { src: "/runSyncLogin.png", caption: "Login page" },
      { src: "/runSyncHomePage.png", caption: "Dashboard with weekly log" },
      { src: "/runSyncDetails.png", caption: "Run detail modal" },
      { src: "/runSyncGoalSetup.png", caption: "Goal setup" },
      { src: "/runSyncPlan.png", caption: "Training plan week view" },
    ],
    code: [
      {
        language: "csharp",
        label: "CSRF-Protected OAuth State Token",
        description: "The state param is a short-lived HMAC-signed token. Strava sends it back on the callback and I verify the signature to confirm the request came from this server. Stops CSRF on the OAuth flow without needing any server-side session.",
        file: "StravaService.cs",
        snippet: `private string GenerateStateToken(int userId)
{
    string key = _configuration["Jwt:Key"] ?? "fallback-state-key";
    string payload = $"{userId}:{DateTimeOffset.UtcNow.AddMinutes(10).ToUnixTimeSeconds()}";
    string signature = Convert.ToBase64String(
        HMACSHA256.HashData(
            Encoding.UTF8.GetBytes(key),
            Encoding.UTF8.GetBytes(payload)));

    return Convert.ToBase64String(Encoding.UTF8.GetBytes($"{payload}.{signature}"));
}

public bool ValidateAndExtractUserIdFromState(string state, out int userId)
{
    userId = 0;
    try
    {
        string decoded = Encoding.UTF8.GetString(Convert.FromBase64String(state));
        string[] parts = decoded.Split('.');
        if (parts.Length != 2) return false;

        string[] payloadParts = parts[0].Split(':');
        if (!int.TryParse(payloadParts[0], out userId)) return false;
        if (!long.TryParse(payloadParts[1], out long expiry)) return false;

        if (DateTimeOffset.UtcNow.ToUnixTimeSeconds() > expiry) return false;

        string key = _configuration["Jwt:Key"] ?? "fallback-state-key";
        string expectedSig = Convert.ToBase64String(
            HMACSHA256.HashData(
                Encoding.UTF8.GetBytes(key),
                Encoding.UTF8.GetBytes(parts[0])));

        return expectedSig == parts[1];
    }
    catch { return false; }
}`,
      },
      {
        language: "csharp",
        label: "Training Plan Periodization Algorithm",
        description: "Mileage goes up 10% per week with automatic cutback weeks every 4th week, then drops to 65% and 40% heading into race day. Each training phase gets its own workout types: Base uses easy runs and strides, Build adds tempo work, Peak brings in intervals.",
        file: "TrainingPlanService.cs",
        snippet: `private static float[] BuildWeeklyMiles(float current, float minWeekly, float peakLong, int planWeeks)
{
    float maxWeekly = peakLong / 0.30f;
    float start = MathF.Max(MathF.Max(current, minWeekly * 0.60f), 8f);
    float peak = 0f;

    var targets = new float[planWeeks];
    targets[0] = start;

    for (int i = 1; i < planWeeks - 2; i++)
    {
        targets[i] = IsCutbackWeek(i + 1)
            ? targets[i - 1] * 0.80f                         // recovery week: drop 20%
            : MathF.Min(targets[i - 1] * 1.10f, maxWeekly); // build: 10% rule
        peak = MathF.Max(peak, targets[i]);
    }

    targets[^2] = MathF.Round(peak * 0.65f, 1); // taper week 1
    targets[^1] = MathF.Round(peak * 0.40f, 1); // race week

    return targets.Select(t => MathF.Round(t, 1)).ToArray();
}

private static bool IsCutbackWeek(int weekNum) => weekNum % 4 == 0;

private static string[] GetQualityWorkouts(int runCount, string phase) =>
    (runCount, phase) switch
    {
        (3, "Base")  => new[] { "easy", "easy_strides" },
        (3, _)       => new[] { "easy", "tempo" },
        (4, "Base")  => new[] { "easy", "easy_strides", "easy" },
        (4, "Build") => new[] { "easy", "tempo", "easy" },
        (4, "Peak")  => new[] { "easy", "intervals", "easy" },
        (4, "Taper") => new[] { "easy", "easy_strides", "easy" },
        (5, "Build") => new[] { "easy", "tempo", "recovery", "easy" },
        (5, _)       => new[] { "easy", "intervals", "recovery", "tempo" },
        (6, _)       => new[] { "easy", "intervals", "recovery", "tempo", "easy" },
        _            => new[] { "easy" },
    };`,
      },
    ],
  },
  {
    title: "Automated Expense Tracker",
    slug: "automated-expense-tracker",
    shortDescription:
      "A personal finance app that imports your bank statements and categorizes everything automatically.",
    description:
      "A personal finance app built with React + TypeScript on the frontend and a C# ASP.NET Core 8 API on the backend. You import your PNC bank CSV and it parses the file, categorizes each transaction using keyword rules, and blocks duplicate uploads with SHA-256 hashing. You can set budgets per category and see your spending broken down in real time.",
    tech: ["React 18", "TypeScript", "Vite", "C# ASP.NET Core 8", "MySQL", "Entity Framework Core", "xUnit", "JWT"],
    features: [
      "PNC CSV import with SHA-256 hash deduplication so the same file can be uploaded multiple times safely",
      "Keyword rule engine that auto-categorizes transactions across 15 default categories",
      "JWT auth with per-user data isolation so your data stays yours",
      "Budget limits per category with real-time overspend alerts",
      "REST API built with ASP.NET Core 8 and Entity Framework Core with the Pomelo MySQL provider",
      "Unit tested with xUnit and Moq using the repository pattern",
    ],
    repoFront: "https://github.com/colinmcintyre47/expenseTracker",
    repoBack: null,
    img: "/expenseDash.png",
    screenshots: [
      { src: "/expenseDash.png", caption: "Dashboard overview" },
      { src: "/expenseTrans.png", caption: "Transaction list" },
      { src: "/expenseUpload.png", caption: "CSV import" },
      { src: "/expenseBudgets.png", caption: "Budget tracking" },
      { src: "/expenseAnal.png", caption: "Spending analytics" },
    ],
    code: {
      language: "csharp",
      label: "C# ASP.NET Core — 7-Stage CSV Import Pipeline",
      snippet: `// StatementService.cs — orchestrates the full import pipeline
public async Task<UploadResultDto> ProcessUploadAsync(
    Stream fileStream, string fileName, string bankName, int userId)
{
    // Stage 1: Select parser by bank format (PNC CSV, Chase CSV, etc.)
    var parser = _parserFactory.GetParser(bankName, Path.GetExtension(fileName));
    var parseResult = await parser.ParseAsync(fileStream);

    // Stage 2: Look up the "Uncategorized" fallback category
    var uncategorized = await _categoryRepo.GetUncategorizedAsync();

    var toInsert = new List<Transaction>();
    foreach (var row in parseResult.Rows)
    {
        // Stage 3: SHA-256 deduplication — same file can be uploaded safely N times
        // Hash = SHA256(userId + date + amount + description)
        var hash = HashHelper.GenerateTransactionHash(
            userId, row.Date, row.Amount, row.Description);

        if (await _transactionRepo.HashExistsAsync(hash)) { result.DuplicateCount++; continue; }

        // Stage 4: Keyword-rule categorization (50+ merchant rules)
        var categoryId = await _categorizationService.CategorizeAsync(
            row.Description, uncategorized.Id);

        toInsert.Add(new Transaction { ..., ImportHash = hash, CategoryId = categoryId });
    }

    // Stage 5: Bulk insert all new transactions in one round-trip
    await _transactionRepo.AddRangeAsync(toInsert);

    foreach (var tx in toInsert)
    {
        // Stage 6: Anomaly detection — flags large/unusual transactions
        if ((await _anomalyService.DetectAnomaliesAsync(tx, userId)).Any())
            tx.IsAnomaly = true;

        // Stage 7: Budget threshold alerts — notifies user if category is near limit
        if (tx.TransactionType == "Debit")
            await _budgetService.CheckAndCreateBudgetAlertsAsync(userId, tx.CategoryId, tx.Date);
    }
}`,
    },
  },
  {
    title: "Capstone Scheduler",
    slug: "capstone-scheduler",
    shortDescription:
      "A drag-and-drop app for building and managing class schedules.",
    description:
      "A scheduling app I built as my capstone project. Admins can drag courses onto a weekly grid to build class schedules, and students can view their assigned sections. It has JWT auth, a Node/Express API, and a MySQL database on the backend.",
    tech: ["React", "React DnD", "Node.js", "Express", "MySQL", "JWT"],
    features: [
      "Drag-and-drop course scheduling built with React DnD",
      "JWT auth with role-based access for admins and students",
      "REST API built with Express.js",
      "MySQL database for persistent schedule storage",
      "Responsive layout that works on desktop and tablet",
    ],
    repoFront:
      "https://github.com/colinmcintyre47/capstonesScheduler-frontend",
    repoBack: "https://github.com/colinmcintyre47/capstonesScheduler-backend",
    img: "/guiiworking.png",
    code: {
      language: "jsx",
      label: "React Hook - Fetching Course Data",
      snippet: `import React, { useState, useEffect } from 'react';

function ScheduleBoard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/listings', {
      headers: {
        'Authorization': \`Bearer \${localStorage.getItem('token')}\`
      }
    })
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      })
      .catch(err => console.error('Failed to fetch:', err));
  }, []);

  if (loading) return <div className="loader">Loading...</div>;

  return (
    <div className="schedule-grid">
      {courses.map(course => (
        <DraggableCourse key={course.id} course={course} />
      ))}
    </div>
  );
}`,
    },
  },
];
