import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type EmotionType = {
    #anxiety;
    #sadness;
    #nervousness;
    #stress;
    #neutral;
  };

  type UserEmotionEntry = {
    userId : Principal;
    timestamp : Time.Time;
    emotion : EmotionType;
    description : Text;
  };

  type EmotionGuidance = {
    emotionType : EmotionType;
    soothingMessage : Text;
    inspirationalQuote : Text;
    personalizedSteps : [Text];
  };

  module UserEmotionEntry {
    public func compare(entry1 : UserEmotionEntry, entry2 : UserEmotionEntry) : Order.Order {
      Int.compare(entry1.timestamp, entry2.timestamp);
    };
  };

  let emotionEntries = Map.empty<Principal, [UserEmotionEntry]>();

  func analyzeEmotion(text : Text) : EmotionType {
    let lowercaseText = text.toLower();

    let anxietyTriggers = ["nervous", "anxious", "worried", "panic"];
    for (trigger in anxietyTriggers.values()) {
      if (lowercaseText.contains(#text(trigger))) {
        return #anxiety;
      };
    };

    let sadnessTriggers = ["sad", "down", "unhappy", "depressed"];
    for (trigger in sadnessTriggers.values()) {
      if (lowercaseText.contains(#text(trigger))) {
        return #sadness;
      };
    };

    let nervousnessTriggers = ["tense", "uneasy", "scared"];
    for (trigger in nervousnessTriggers.values()) {
      if (lowercaseText.contains(#text(trigger))) {
        return #nervousness;
      };
    };

    let stressTriggers = ["stress", "pressured", "overwhelmed"];
    for (trigger in stressTriggers.values()) {
      if (lowercaseText.contains(#text(trigger))) {
        return #stress;
      };
    };

    #neutral;
  };

  func generateEmotionGuidance(emotionType : EmotionType, description : Text) : EmotionGuidance {
    switch (emotionType) {
      case (#anxiety) {
        {
          emotionType;
          soothingMessage = "Empathetic Response: It’s understandable that you’re feeling anxious. " # description # " Try deep breathing exercises and remember that it’s okay to feel this way.";
          inspirationalQuote = "Inspirational Quote: \"You don’t have to control your thoughts. You just have to stop letting them control you.\" - Dan Millman";
          personalizedSteps = [
            "Practice mindful breathing for 5 minutes.",
            "Write down your worries to better understand them.",
            "Take a short walk or engage in light exercise.",
            "Repeat a calming mantra or positive affirmation.",
          ];
        };
      };
      case (#sadness) {
        {
          emotionType;
          soothingMessage = "Empathetic Response: It’s perfectly okay to feel sad at times. " # description # " Connecting with friends or family can help, and it’s important to give yourself time to process these emotions.";
          inspirationalQuote = "Inspirational Quote: \"Tough times never last, but tough people do.\" - Robert H. Schuller";
          personalizedSteps = [
            "Reach out to a friend or loved one.",
            "Write about your feelings in a journal.",
            "Engage in a comforting activity or hobby.",
            "Take small steps to maintain your daily routine.",
          ];
        };
      };
      case (#nervousness) {
        {
          emotionType;
          soothingMessage = "Empathetic Response: Nervousness is a common feeling, especially during uncertain times. " # description # " Focus on grounding techniques, and remember that you are not alone.";
          inspirationalQuote = "Inspirational Quote: \"Nothing in life is to be feared, it is only to be understood.\" - Marie Curie";
          personalizedSteps = [
            "Identify the source of your nervousness.",
            "Use grounding techniques to stay present.",
            "Visualize a positive outcome.",
            "Practice gratitude for what is going well.",
          ];
        };
      };
      case (#stress) {
        {
          emotionType;
          soothingMessage = "Empathetic Response: Stress can feel overwhelming, but remember to take things one step at a time. " # description # " Small breaks and self-care can make a big difference.";
          inspirationalQuote = "Inspirational Quote: \"The greatest weapon against stress is our ability to choose one thought over another.\" - William James";
          personalizedSteps = [
            "Break tasks into smaller, manageable steps.",
            "Take short breaks to clear your mind.",
            "Engage in physical activity or stretching.",
            "Practice deep breathing or meditation techniques.",
          ];
        };
      };
      case (#neutral) {
        {
          emotionType;
          soothingMessage = "Empathetic Response: Thank you for sharing how you’re feeling. " # description # " It’s important to acknowledge and process all emotions.";
          inspirationalQuote = "Inspirational Quote: \"Every day may not be good... but there's something good in every day.\" - Alice Morse Earle";
          personalizedSteps = [
            "Maintain regular check-ins with yourself.",
            "Set small, achievable goals each day.",
            "Practice gratitude for positive aspects of your life.",
            "Take time for self-reflection and self-care.",
          ];
        };
      };
    };
  };

  func storeEmotionEntry(userId : Principal, emotion : EmotionType, description : Text) {
    let entry : UserEmotionEntry = {
      userId;
      timestamp = Time.now();
      emotion;
      description;
    };

    let currentEntries = switch (emotionEntries.get(userId)) {
      case (null) { [] };
      case (?entries) { entries };
    };

    let newEntries = currentEntries.concat([entry]);
    emotionEntries.add(userId, newEntries);
  };

  public shared ({ caller }) func processEmotionInput(description : Text) : async EmotionGuidance {
    let emotionType = analyzeEmotion(description);
    storeEmotionEntry(caller, emotionType, description);
    generateEmotionGuidance(emotionType, description);
  };

  public query ({ caller }) func getUserEntries(userId : Principal) : async [UserEmotionEntry] {
    switch (emotionEntries.get(userId)) {
      case (null) { Runtime.trap("No entries found for user") };
      case (?entries) { entries.sort() };
    };
  };

  public query ({ caller }) func getAllEntries() : async [UserEmotionEntry] {
    let allEntries = emotionEntries.values().toArray().foldRight<[UserEmotionEntry], [UserEmotionEntry]>(
      [],
      func(entries, acc) { entries.concat(acc) },
    );
    allEntries.sort();
  };
};

