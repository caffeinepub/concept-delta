import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Option "mo:core/Option";

actor {
  type User = {
    id : Principal;
    email : Text;
    name : Text;
    userClass : Nat;
    role : Text;
    subscriptionVerified : Bool;
    blocked : Bool;
    registeredAt : Time.Time;
  };

  type Question = {
    id : Nat;
    questionText : ?Text;
    questionImage : ?Blob;
    option1Text : ?Text;
    option1Image : ?Blob;
    option2Text : ?Text;
    option2Image : ?Blob;
    option3Text : ?Text;
    option3Image : ?Blob;
    option4Text : ?Text;
    option4Image : ?Blob;
    correctAnswer : Nat;
    explanation : Text;
    subject : Text;
    questionClass : Nat;
  };

  type Test = {
    id : Nat;
    name : Text;
    testType : Text;
    subject : Text;
    testClass : Nat;
    section1Duration : Nat;
    section2Duration : ?Nat;
    questionIDs : [Nat];
    marksPerQuestion : Nat;
    published : Bool;
    scheduledFor : ?Time.Time;
    createdAt : Time.Time;
  };

  type Result = {
    id : Nat;
    userId : Principal;
    testId : Nat;
    score : Nat;
    section1Time : Nat;
    section2Time : ?Nat;
    totalTime : Nat;
    answers : [Nat];
    markedForReview : [Bool];
    submittedAt : Time.Time;
  };

  type Suggestion = {
    id : Nat;
    userId : Principal;
    text : Text;
    status : Text;
    submittedAt : Time.Time;
  };

  module Result {
    public func compareByScoreTime(a : Result, b : Result) : Order.Order {
      switch (Nat.compare(b.score, a.score)) {
        case (#equal) { Nat.compare(a.totalTime, b.totalTime) };
        case (other) { other };
      };
    };
  };

  let users = Map.empty<Principal, User>();
  let questions = Map.empty<Nat, Question>();
  let tests = Map.empty<Nat, Test>();
  let results = Map.empty<Nat, Result>();
  let suggestions = Map.empty<Nat, Suggestion>();

  var questionIdCounter = 0;
  var testIdCounter = 0;
  var resultIdCounter = 0;
  var suggestionIdCounter = 0;

  public shared ({ caller }) func registerUser(email : Text, name : Text, userClass : Nat) : async Principal {
    if (users.containsKey(caller)) {
      Runtime.trap("User already exists");
    };

    let user : User = {
      id = caller;
      email;
      name;
      userClass;
      role = "student";
      subscriptionVerified = false;
      blocked = false;
      registeredAt = Time.now();
    };

    users.add(caller, user);
    caller;
  };

  public query ({ caller }) func getUser(principal : Principal) : async User {
    switch (users.get(principal)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) { user };
    };
  };

  public shared ({ caller }) func updateUser(name : Text, userClass : Nat) : async () {
    let user = switch (users.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?existing) { existing };
    };

    if (user.blocked) {
      Runtime.trap("User is blocked");
    };

    let updatedUser : User = {
      user with name;
      userClass;
    };

    users.add(caller, updatedUser);
  };

  public shared ({ caller }) func blockUser(principal : Principal) : async () {
    let user = switch (users.get(principal)) {
      case (null) { Runtime.trap("User not found") };
      case (?existing) { existing };
    };

    let updatedUser : User = { user with blocked = true };
    users.add(principal, updatedUser);
  };

  public shared ({ caller }) func verifySubscription(principal : Principal, verified : Bool) : async () {
    let user = switch (users.get(principal)) {
      case (null) { Runtime.trap("User not found") };
      case (?existing) { existing };
    };

    let updatedUser : User = { user with subscriptionVerified = verified };
    users.add(principal, updatedUser);
  };

  public shared ({ caller }) func createQuestion(
    questionText : ?Text,
    questionImage : ?Blob,
    option1Text : ?Text,
    option1Image : ?Blob,
    option2Text : ?Text,
    option2Image : ?Blob,
    option3Text : ?Text,
    option3Image : ?Blob,
    option4Text : ?Text,
    option4Image : ?Blob,
    correctAnswer : Nat,
    explanation : Text,
    subject : Text,
    questionClass : Nat,
  ) : async Nat {
    if (correctAnswer < 1 or correctAnswer > 4) {
      Runtime.trap("correctAnswer must be between 1 and 4");
    };

    questionIdCounter += 1;
    let question : Question = {
      id = questionIdCounter;
      questionText;
      questionImage;
      option1Text;
      option1Image;
      option2Text;
      option2Image;
      option3Text;
      option3Image;
      option4Text;
      option4Image;
      correctAnswer;
      explanation;
      subject;
      questionClass;
    };

    questions.add(questionIdCounter, question);
    questionIdCounter;
  };

  public query ({ caller }) func getQuestion(id : Nat) : async Question {
    switch (questions.get(id)) {
      case (null) { Runtime.trap("Question not found") };
      case (?question) { question };
    };
  };

  public query ({ caller }) func getAllQuestions(subject : ?Text, questionClass : ?Nat) : async [Question] {
    questions.values().toArray().filter(
      func(q) {
        let subjectMatch = switch (subject) {
          case (null) { true };
          case (?s) { q.subject == s };
        };
        switch (questionClass) {
          case (null) { subjectMatch };
          case (?c) { subjectMatch and (q.questionClass == c) };
        };
      }
    );
  };

  public shared ({ caller }) func deleteQuestion(id : Nat) : async () {
    let existed = questions.containsKey(id);
    questions.remove(id);
    if (not existed) { Runtime.trap("Question not found") };
  };

  public shared ({ caller }) func createTest(
    name : Text,
    testType : Text,
    subject : Text,
    testClass : Nat,
    section1Duration : Nat,
    section2Duration : ?Nat,
    questionIDs : [Nat],
    marksPerQuestion : Nat,
  ) : async Nat {
    switch (testType) {
      case ("fullSyllabus") {
        if (questionIDs.size() != 150) {
          Runtime.trap("Full-syllabus test requires exactly 150 questions");
        };
      };
      case ("chapterWise") {
        if (section1Duration < 1) {
          Runtime.trap("Invalid duration for chapterWise test");
        };
      };
      case (_) { Runtime.trap("Invalid testType") };
    };

    testIdCounter += 1;
    let test : Test = {
      id = testIdCounter;
      name;
      testType;
      subject;
      testClass;
      section1Duration;
      section2Duration;
      questionIDs;
      marksPerQuestion;
      published = false;
      scheduledFor = null;
      createdAt = Time.now();
    };

    tests.add(testIdCounter, test);
    testIdCounter;
  };

  public shared ({ caller }) func publishTest(id : Nat) : async () {
    let test = switch (tests.get(id)) {
      case (null) { Runtime.trap("Test not found") };
      case (?existing) { existing };
    };

    let updatedTest : Test = { test with published = true };
    tests.add(id, updatedTest);
  };

  public query ({ caller }) func getAvailableTests(testClass : Nat) : async [Test] {
    tests.values().toArray().filter(
      func(t) {
        t.published and t.testClass == testClass
      }
    );
  };

  public query ({ caller }) func getTestById(id : Nat) : async Test {
    switch (tests.get(id)) {
      case (null) { Runtime.trap("Test not found") };
      case (?test) { test };
    };
  };

  public shared ({ caller }) func deleteTest(id : Nat) : async () {
    let existed = tests.containsKey(id);
    tests.remove(id);
    if (not existed) { Runtime.trap("Test not found") };
  };

  public shared ({ caller }) func submitTest(
    testId : Nat,
    answers : [Nat],
    section1Time : Nat,
    section2Time : ?Nat,
    markedForReview : [Bool],
  ) : async Nat {
    let test = switch (tests.get(testId)) {
      case (null) { Runtime.trap("Test not found") };
      case (?existing) { existing };
    };

    if (test.questionIDs.size() != answers.size()) {
      Runtime.trap("Number of answers does not match number of questions");
    };

    var score = 0;
    let questionIDs = test.questionIDs;

    let questionIter = questionIDs.enumerate();
    switch (test.testType) {
      case ("fullSyllabus") {
        for ((i, qId) in questionIter) {
          let question = switch (questions.get(qId)) {
            case (null) { Runtime.trap("Question not found for id " # qId.toText()) };
            case (?q) { q };
          };
          if (answers[i] == question.correctAnswer) {
            score += if (question.subject == "Maths") { 2 } else { 1 };
          };
        };
      };
      case ("chapterWise") {
        for ((i, qId) in questionIter) {
          let question = switch (questions.get(qId)) {
            case (null) { Runtime.trap("Question not found for id " # qId.toText()) };
            case (?q) { q };
          };
          if (answers[i] == question.correctAnswer) {
            score += test.marksPerQuestion;
          };
        };
      };
      case (_) { Runtime.trap("Invalid testType") };
    };

    resultIdCounter += 1;
    let result : Result = {
      id = resultIdCounter;
      userId = caller;
      testId;
      score;
      section1Time;
      section2Time;
      totalTime = section1Time + section2Time.get(0);
      answers;
      markedForReview;
      submittedAt = Time.now();
    };

    results.add(resultIdCounter, result);
    resultIdCounter;
  };

  public query ({ caller }) func getResult(_testId : Nat, _userId : Principal) : async Result {
    Runtime.trap("Not implemented, only persistent data is stored in the backend for single-user games. You can complete the implementation client-side. Please refer to the readme for this template for best practices and code samples for implementation in TypeScript.");
  };

  public query ({ caller }) func getLeaderboard(testId : Nat) : async [LeaderboardEntry] {
    let filtered = results.values().toArray().filter(
      func(r) { r.testId == testId }
    );

    let sorted = filtered.sort(Result.compareByScoreTime);

    let topTenIter = sorted.enumerate().take(10).map(
      func((index, r)) {
        let user = switch (users.get(r.userId)) {
          case (null) { Runtime.trap("User not found") };
          case (?existing) { existing };
        };
        {
          rank = index + 1;
          userName = user.name;
          score = r.score;
          totalTime = r.totalTime;
        };
      }
    );
    topTenIter.toArray();
  };

  public shared ({ caller }) func submitSuggestion(text : Text) : async Nat {
    suggestionIdCounter += 1;
    let suggestion : Suggestion = {
      id = suggestionIdCounter;
      userId = caller;
      text;
      status = "Pending";
      submittedAt = Time.now();
    };

    suggestions.add(suggestionIdCounter, suggestion);
    suggestionIdCounter;
  };

  public query ({ caller }) func getSuggestions() : async [Suggestion] {
    suggestions.values().toArray();
  };

  public shared ({ caller }) func updateSuggestionStatus(id : Nat, status : Text) : async () {
    let suggestion = switch (suggestions.get(id)) {
      case (null) { Runtime.trap("Suggestion not found") };
      case (?existing) { existing };
    };

    let updatedSuggestion : Suggestion = {
      suggestion with status;
    };
    suggestions.add(id, updatedSuggestion);
  };

  type LeaderboardEntry = {
    rank : Nat;
    userName : Text;
    score : Nat;
    totalTime : Nat;
  };
};
