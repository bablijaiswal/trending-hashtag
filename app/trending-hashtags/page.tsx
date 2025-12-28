"use client";

import { FaTwitter, FaInstagram } from "react-icons/fa";
import { useEffect } from 'react';

export default function Trending() {
  const countries = ["Worldwide", "United States", "India", "United Kingdom", "Australia"];
  const sample = [
    { tag: "#trending", count: "1.2M" },
    { tag: "#viral", count: "980K" },
    { tag: "#instagood", count: "760K" },
    { tag: "#reels", count: "640K" },
  ];

  useEffect(()=>{
    // Wrap plain-text hashtags inside the trending page with a span for styling.
    try{
      const root = document.querySelector('.th-trending-inner');
      if(!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const re = /(#\w[\w-]*)/g;
      const nodes: Text[] = [];
      while(walker.nextNode()) nodes.push(walker.currentNode as Text);
      nodes.forEach(t => {
        if(!t.nodeValue) return;
        if(!re.test(t.nodeValue)) return;
        const frag = document.createDocumentFragment();
        let lastIndex = 0;
        t.nodeValue.replace(re, (m, p1, offset)=>{
          // append preceding text
          if(offset > lastIndex) frag.appendChild(document.createTextNode(t.nodeValue!.slice(lastIndex, offset)));
            const s = document.createElement('span'); 
            s.className = 'th-hashtag'; 
            s.textContent = m;
          frag.appendChild(s);
          lastIndex = offset + m.length;
          return m;
        });
        // append remaining text
        if(lastIndex < t.nodeValue.length) frag.appendChild(document.createTextNode(t.nodeValue.slice(lastIndex)));
        if(frag.childNodes.length) t.parentNode?.replaceChild(frag, t);
      });
  }catch{ }
  },[]);

  return (
    <div className="th-trending-root">
      <div className="th-trending-inner">
  <h1><span className="orange">Trending Hashtags:</span> Boost Reach &amp; engagement with<br/> Trending TrendingHashtag</h1>

        <p className="th-lead">Explore the top trending hashtags worldwide with trendinghashtag, spark real conversations, and boost your likes, shares, and comments. <span className="orange">Join the excitement</span>- every right hashtag maximizes the chance to connect, inspire, and share your unique story, post, or article with the world so that you can influence more viewers.</p>

        <div className="th-controls">
          <select aria-label="country-select">
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="th-table-wrap">
          <div className="th-table">
          <div className="th-table-row th-table-header">
            <div>Rank</div>
            <div>Hashtags</div>
            <div>Post Count</div>
            <div>Domain</div>
            <div>Copy</div>
          </div>

          {sample.map((s, i) => (
            <div className="th-table-row" key={s.tag}>
              <div>{i + 1}</div>
              <div>{s.tag}</div>
              <div>{s.count}</div>
              <div>Instagram</div>
              <div><button className="th-copy" onClick={() => navigator.clipboard?.writeText(s.tag)}>Copy</button></div>
            </div>
          ))}
          </div>
        </div>

        <h2>Trending Hashtags On Instagram For Free</h2>
        <p>Trending Hashtag generator allows you to generate trending trendinghashtag. We sorted viral hashtags for Instagram so that you speed up your search.</p>

        <p>You can generate trending hashtags for Instagram for free by using our <a href="#" className="orange">Instagram hashtags generator tool</a>. This article will guide you how to check trending hashtags on Instagram for free without any hassle.</p>

        <p>Our hashtag generator tool will show you all the trending hashtags on Instagram today. This will help you to boost your social media posts or videos.</p>

        <p>With this, we have different hashtags generator tools that you can use to get the best and trending hashtags. Check out some best hashtags tools that will help you to increase your online visibility.</p>

        <ul className="tool-links">
          <li>Instagram Hashtags Generator</li>
          <li>Youtube Hashtags Generator</li>
          <li>Instagram Story Saver</li>
          <li>Facebook Hashtags Generator</li>
          <li>Twitter Hashtags Generator</li>
        </ul>

        <h3>How To Find Trending Hashtags For Instagram?</h3>
        <p>The UI of our Instagram Hashtag Generator is very simple. Anyone can use our hashtag generator and get the best hashtags for Instagram in just a single click. Here, we will guide you how to get the trending hashtags on Instagram quickly. Please follow the given instructions to find trending hashtags for Instagram.</p>

        <ol>
          <li>First, open your browser like chrome or mozilla firefox and search trendinghashtag.in</li>
          <li>You will see a search bar. Just type the keyword or phrase for what you want hashtags.</li>
          <li>After typing the word, hit the enter button or click on the search icon.</li>
          <li>After clicking on the search icon within a few seconds you will get the trending and best hashtags on Instagram.</li>
          <li>Copy the hashtags and use them where you want.</li>
        </ol>

        <h3>Most Popular Instagram Hashtags You Should Know</h3>
        <p>The best way to become viral on Instagram is using top instagram hashtags. Here, we give top 10 hashtags on Instagram that you can use and become viral.</p>

        <ul className="popular-list">
          <li>#love: Receives around 1.835 billion monthly searches.</li>
          <li>#instahood: Draws about 1.150 billion searches every month.</li>
          <li>#fashion: Gains roughly 8.127 million searches monthly.</li>
          <li>#photooftheday: Seen in nearly 797.3 million monthly searches.</li>
          <li>#beautiful: Used in about 661 million searches per month.</li>
          <li>#art: Featured in approximately 649.9 million monthly searches.</li>
          <li>#photography: Captures around 583.1 million searches each month.</li>
          <li>#happy: Appears in about 578.8 million monthly searches.</li>
          <li>#cute: Receives close to 569.1 million searches every month.</li>
          <li>#followme: Generates roughly 528.5 million searches monthly.</li>
        </ul>

        <h3>Best Hashtags For Likes and Followers</h3>
        <p>Here, we give some best hashtags for Instagram for increasing likes and followers. Have a look.</p>
        <ol>
          <li>#love</li>
          <li>#instagood</li>
          <li>#fashion</li>
          <li>#instagram</li>
          <li>#photooftheday</li>
          <li>#art</li>
          <li>#photography</li>
          <li>#beautiful</li>
        </ol>

        <h3>Different Kinds of Hashtags</h3>
        <p>There are different kinds of hashtags according to the niche. Here, we give some popular Niche hashtags, please check.</p>

        <h4>YouTube Trending Hashtags</h4>
        <p>#youtube #youtuber #youtubechannel #youtubevideos #newvideo #subscribe #shorts #youtubeshorts #vlog #vlogger #contentcreator #creators #videomaker #viralvideo #trending #musicvideo #funnyvideos #comedyvideo #howto #tutorial #learning #diyproject #techreview #unboxing #livestream #gamingcommunity #gamestream #twitchstreamer #letsplay #reactvideo #btsvideo #cinematography #editingtips #storytime #inspiration #socialmedia</p>

        <h4>Top Related Best Trending Hashtags for #youtube To Grow Instagram Engagement</h4>
        <p>#beauty #fashion #makeup #travel #photography #vlog #vlogger #food #cooking #recipe #art #artist #design #technology #education #news #sports #fitness #motivation #inspiration #quotes #happy #love #family #friends #fun #cute #photooftheday #picoftheday #followme #lifestyle #health #blogger #creativity #goals #success #explorepage #viralreels #socialmedia #digitalmarketing #branding #influencer #selflove #positivevibes #entrepreneur #mindset #youtubeshorts #contentcreator</p>

        <h4>Trending Reels Hashtags</h4>
        <p>#reels #reelsinstagram #instagramreels #explore #explorepage #viral #viralreels #trending #trendingreels #instagood #instadaily #foryou #foryoupage #fyp #love #funny #memes #follow #followme #like #video #music #dance #art #fashion #beautiful #cute #happy #photography #travel #reelitfeelit #reelsvideo #creative #comedy #inspiration #motivation #lifestyle #blogger #makeup #fitness #ootd #model #style #selfie #igers #reelsteady #behindthescenes #weekendvibes</p>

        <h4>Twitter Trending Hashtags</h4>
        <p>#travel #photography #nature #art #fashion #music #food #love #instagood #photooftheday #beautiful #happy #cute #tbt #like4like #followme #picoftheday #summer #instadaily #friends #fun #style #smile #me #follow #instalike #amazing #life #beauty #girl #trendingnow #viral #news #tech #breakingnews #twittertrending #motivation #inspiration #repost #loveit #goodvibes #entrepreneur #positivity #selflove #goals #socialmedia #mondaymotivation #weekendvibes #currentevents</p>

        <h4>Trending Video Hashtags</h4>
        <p>#viral #trending #explore #explorepage #foryou #fyp #foryoupage #reels #instagram #instagood #tiktok #video #funny #memes #follow #love #like #cute #music #happy #fashion #beautiful #followme #instadaily #photography #art #style #travel #photooftheday #life #shorts #youtubeshorts #vlog #contentcreator #reelvideo #creative #behindthescenes #relatable #laugh #reelitfeelit #comedy #motivation #aesthetic #cinematic #viralvideo #funnyvideos #videomaker</p>

        <h4>Instagram Hashtags For Likes</h4>
        <p>#like #likeforlike #like4like #liketime #likeback #likeall #liking #likealways #instalike #instagood #likeme #follow #followme #followforfollow #f4f #l4l #followback #follow4follow #followalways #instadaily #likes #likethis #liketkit #photooftheday #love #likeforfollow #likebackteam #likeforshoutout #like4follow #followforlike #doubletap #liker #tagforlikes #getlikes #likesforlikes #likesreturned #boostlikes #likersgonnalike #heartit #dailylikes #supportsmallaccounts #viralposts #explorepage #trendingnow #lovethis #socialgrowth</p>

        <h4>Some More Hashtags For Other Categories</h4>
        <p>#travel #food #fashion #christmas #photography #gym #yoga #nature #cat #dog #wedding #summer #love #funny #happy</p>

        <h3>How To Use Hashtags On Instagram?</h3>
  <p>Use a &quot;#&quot; symbol with your keyword or phrase. Add it in the caption for better results.</p>

        <h3>How Many Hashtags We Can Use On Instagram?</h3>
        <p>If you are confused how many hashtags you can use on Instagram then the answer is 3 to 5 related hashtags. Maximum you can use up to 30 hashtags in an Instagram post.</p>

        {/* Bottom card + FAQ CTA + Footer (from screenshot) */}
        <section className="th-dont-stop">
          <div className="th-card">
            <h2>Don’t Stop at Hashtags — Build the Perfect Post</h2>
            <p>Why stop at hashtags? Build your complete social media post with our tools:</p>
            <ul>
              <li><a href="#" className="orange">Social Media Video Downloader</a> - Save any videos for free without a watermark.</li>
              <li><a href="#" className="orange">Thumbnail Downloader</a> - Download YouTube thumbnails for free.</li>
              <li><a href="#" className="orange">Banned Hashtags</a> - Check and remove banned hashtags.</li>
            </ul>
            <p className="th-fun">Fun Fact: Social Media posts with at least one hashtag get approximately 12% more engagement. Now, imagine using <strong>trending hashtags</strong> for your post.</p>
          </div>

          <div className="th-faq-cta">
            <button className="th-faq-btn">Frequently Asked Questions (FAQs)</button>
          </div>
        </section>

      </div>
        <footer className="th-footer dark">
          <div className="th-footer-inner th-content">
            <div className="footer-grid">
              <div className="footer-col">
                <h4>About Us</h4>
                <p>We are your all-in-one destination to grow your social media presence. We provide AI-powered tools to enhance your online presence across different platforms like Facebook, Instagram, Twitter, and more.</p>
              </div>

              <div className="footer-col">
                <h4>Tools</h4>
                <ul>
                  <li><a href="#">Instagram Video Downloader</a></li>
                  <li><a href="#">YouTube Video Downloader</a></li>
                  <li><a href="#">Couple Hashtag Generator</a></li>
                  <li><a href="#">Wedding Hashtag Generator</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>Hashtags</h4>
                <ul>
                  <li><a href="#">Home</a></li>
                  <li><a href="#">Trending Hashtags</a></li>
                  <li><a href="#">Banned Hashtags</a></li>
                  <li><a href="#">Popular Categories</a></li>
                </ul>
              </div>

              <div className="footer-col contact-col">
                <h4>Contact Us</h4>
                <ul className="contact-list">
                  <li><a href="#">Privacy Policy</a></li>
                  <li>Email: <a href="mailto:info@cyberclipper.com">info@cyberclipper.com</a></li>
                </ul>
                <div className="social-icons">
                  <a href="#" aria-label="twitter"><FaTwitter /></a>
                  <a href="#" aria-label="instagram"><FaInstagram /></a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">© 2025 Trending Hashtag. Powered by CyberClicker InfoTech LLP. All rights reserved.</div>
          </div>
        </footer>
    </div>
  );
}

// Note: We keep DOM-processing here intentionally so the page can wrap plain-text
// hashtags (e.g. "#love") in a span for consistent styling without editing every
// paragraph manually. This component is marked `use client` so this effect runs in
// the browser.
