using System;
using GramParserLib;
using System.Collections.Immutable;

namespace GramParserLibUnitTest.Meta
{
    [TestClass]
    public class MetaGrammarParsingTest : MetaGrammarBaseTest
    {
        [TestMethod]
        public void ParsingString()
        {
            var ruleSet = MetaGrammar.ParseGrammar("rule main = \"a\";");

            Assert.IsNotNull(ruleSet);
        }

        [TestMethod]
        public void ParsingSequence()
        {
            var ruleSet = MetaGrammar.ParseGrammar("rule seq = \"a\" \"b\";");

            Assert.IsNotNull(ruleSet);
        }
    }
}