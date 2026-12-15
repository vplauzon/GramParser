using System;
using System.Collections.Immutable;
using System.Linq;
using GramParserLib;
using GramParserLib.Rule;

namespace GramParserLibUnitTest.Rule
{
    [TestClass]
    public class TrivialRuleTest : BaseTest
    {
        [TestMethod]
        public void EmptyNone()
        {
            var rule = MatchNoneRule.Instance;
            var match = rule.Match(new ExplorerContext("")).FirstOrDefault();

            Assert.IsNull(match);
        }

        [TestMethod]
        public void EmptyAny()
        {
            var rule = new MatchAnyCharacterRule(null, null) as IRule;
            var match = rule.Match(new ExplorerContext("")).FirstOrDefault();

            Assert.IsNull(match);
        }
    }
}