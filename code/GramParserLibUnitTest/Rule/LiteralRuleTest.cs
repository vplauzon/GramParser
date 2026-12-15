using System;
using System.Linq;
using System.Collections.Immutable;
using GramParserLib;
using GramParserLib.Rule;

namespace GramParserLibUnitTest.Rule
{
    [TestClass]
    public class LiteralRuleTest : BaseTest
    {
        [TestMethod]
        public void Literal()
        {
            var rule = new LiteralRule("Lit", null, "great") as IRule;
            var match = rule.Match(new ExplorerContext("great")).FirstOrDefault();
            var nomatch = rule.Match(new ExplorerContext("h")).FirstOrDefault();

            Assert.IsNotNull(match, "Success");
            Assert.AreEqual(rule.RuleName, match!.Rule.RuleName, "Rule");
            Assert.AreEqual(5, match.Text.Length, "Content");

            Assert.IsNull(nomatch, "Failure");
        }
   }
}