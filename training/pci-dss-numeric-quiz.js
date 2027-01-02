(() => {
  'use strict';
  // Original practice questions based on PCI DSS v4.0.1, defined approach.
  // Each record: requirement, question, correct choice, three distractors, explanation.
  const questions = [
    ['1.2.7','What is the longest permitted routine interval for reviewing network security control rules?','6 months',['3 months','12 months','18 months'],'Review network security control rules at least every six months to confirm that they remain necessary and effective.'],
    ['3.2.1','How frequently must an entity verify that account data beyond its retention limit has been securely removed or made unrecoverable?','Every 3 months',['Every month','Every 6 months','Every 12 months'],'A recurring verification at least every three months helps ensure that old account data is not retained beyond the approved retention schedule.'],
    ['3.4.1','For a PAN displayed without a documented business need for more digits, how many trailing digits may be shown in addition to the BIN?','4 digits',['2 digits','6 digits','8 digits'],'The normal display limit is the BIN plus the final four digits. Personnel with a legitimate and documented business need may be authorized to see more.'],
    ['6.2.2','What is the maximum regular interval between secure software development training for developers of bespoke and custom software?','12 months',['3 months','6 months','24 months'],'Developers must receive relevant security training at least annually, covering secure design and coding for the technologies they use.'],
    ['6.3.3','After release, how quickly must applicable patches for critical or high-security vulnerabilities be installed?','Within 1 month',['Within 2 months','Within 3 months','Within 6 months'],'Critical and high-security patches have a one-month deadline. Other applicable updates follow a risk-based timeframe.'],
    ['7.2.4','What is the longest regular interval for reviewing user accounts and their access privileges, including third-party and vendor accounts?','6 months',['3 months','9 months','12 months'],'Access reviews at least every six months help identify unnecessary privileges. Inappropriate access must be corrected and management must acknowledge that access remains appropriate.'],
    ['8.2.6','Within how many days must inactive user accounts be disabled or removed?','90 days',['30 days','60 days','120 days'],'Inactive user accounts cannot remain enabled indefinitely: the deadline is 90 days of inactivity.'],
    ['8.2.8','What inactivity threshold triggers re-authentication before a user can resume a session?','15 minutes',['5 minutes','30 minutes','60 minutes'],'A session idle for more than 15 minutes requires the user to authenticate again before reactivating it.'],
    ['8.3.4','What is the maximum number of failed authentication attempts allowed before locking the user ID?','10 attempts',['5 attempts','6 attempts','15 attempts'],'The defined approach requires lockout by the tenth unsuccessful attempt. An organization may impose a lower limit.'],
    ['8.3.4','If lockout ends by elapsed time rather than confirmation of the user’s identity, what is the shortest permitted lockout period?','30 minutes',['10 minutes','15 minutes','60 minutes'],'A time-based lockout lasts at least 30 minutes. Earlier reactivation is possible after the user’s identity is confirmed.'],
    ['8.3.6','For systems supporting the required password length, what minimum length does PCI DSS specify for passwords or passphrases?','12 characters',['8 characters','10 characters','16 characters'],'The standard minimum is 12 characters and the password or passphrase must include letters and numbers.'],
    ['8.3.6','If a system does not support a password or passphrase of 12 characters, what is the permitted fallback minimum?','8 characters',['6 characters','7 characters','10 characters'],'The eight-character exception applies only to systems unable to support 12 characters; alphabetic and numeric characters are still required.'],
    ['8.3.7','Under the defined approach, how many of the most recently used passwords or passphrases must be excluded when choosing a new one?','4 passwords',['3 passwords','6 passwords','12 passwords'],'The new password cannot repeat any of the four most recently used passwords or passphrases. This differs from the separate 12-month objective of the customized approach.'],
    ['8.3.9','When a password is the only authentication factor and dynamic account-security assessment is not used, what is the longest interval between password changes?','90 days',['30 days','60 days','180 days'],'The periodic-change option requires a change at least every 90 days. Real-time access decisions based on dynamic assessment of account security are the alternative.'],
    ['8.3.10.1','For a service provider’s customer users who authenticate solely with a password, what is the maximum change interval if the periodic-change option is used?','90 days',['30 days','60 days','120 days'],'Service providers using periodic changes must change such customer passwords at least every 90 days. Dynamic account-security assessment is an alternative.'],
    ['9.2.1.1','Unless legally restricted, what is the minimum retention period for records from physical access monitoring of sensitive CDE areas?','3 months',['1 month','6 months','12 months'],'Retain camera footage or physical access control monitoring records, as applicable, for at least three months unless the law restricts retention.'],
    ['10.5.1','What is the minimum total retention period for audit log history?','12 months',['3 months','6 months','24 months'],'Keep audit logs for at least one year, with the latest three months immediately available for investigation and analysis.'],
    ['10.5.1','How many of the most recent months of audit logs must be immediately available for analysis?','3 months',['1 month','6 months','12 months'],'The latest three months must be readily accessible; the overall minimum retention period is 12 months.'],
    ['10.4.1','What is the minimum review frequency for security events and the specified logs of critical and security-related systems?','Daily',['Weekly','Monthly','Quarterly'],'The specified audit logs must be reviewed every day. The frequency for other logs is determined separately under the applicable targeted risk analysis.'],
    ['11.2.1','What is the maximum routine interval for detecting and identifying authorized and unauthorized wireless access points?','3 months',['1 month','6 months','12 months'],'Wireless access point checks must take place at least every three months, even if authorized wireless networking is not in use.'],
    ['11.3.1','What is the maximum scheduled interval between internal vulnerability scans?','3 months',['1 month','6 months','12 months'],'Internal scans are required at least every three months. Additional scans following significant changes are addressed by 11.3.1.3.'],
    ['11.3.2','What is the maximum scheduled interval between external vulnerability scans conducted by an Approved Scanning Vendor (ASV)?','3 months',['1 month','6 months','12 months'],'An ASV must conduct the regular external scans at least every three months. Additional post-change scanning is addressed in 11.3.2.1.'],
    ['11.4.2','Apart from tests triggered by significant infrastructure or application changes, what is the longest interval between internal penetration tests?','12 months',['3 months','6 months','24 months'],'Internal penetration testing is required at least annually and after significant infrastructure or application upgrades or changes.'],
    ['11.4.3','Apart from tests triggered by significant infrastructure or application changes, what is the longest interval between external penetration tests?','12 months',['3 months','6 months','24 months'],'External penetration testing is required at least annually and after significant infrastructure or application upgrades or changes.'],
    ['11.4.5','For an entity other than a service provider using segmentation to isolate the CDE, what is the maximum scheduled interval between segmentation penetration tests?','12 months',['3 months','6 months','24 months'],'Segmentation testing must occur at least annually and after changes to segmentation controls or methods. Service providers have a shorter interval.'],
    ['11.4.6','For a service provider using segmentation to isolate the CDE, what is the maximum scheduled interval between segmentation penetration tests?','6 months',['3 months','9 months','12 months'],'Service providers must test segmentation at least every six months and after changes to segmentation controls or methods.'],
    ['11.5.2','What is the minimum frequency for comparing critical files using a change-detection mechanism?','Weekly',['Daily','Monthly','Quarterly'],'The file comparison must run at least once a week. The mechanism must alert personnel to unauthorized changes; more frequent comparisons are allowed.'],
    ['12.4.2','For service providers, how often at minimum must reviews confirm that personnel are performing specified PCI DSS-related operational tasks as required?','Every 3 months',['Every month','Every 6 months','Every 12 months'],'The quarterly reviews verify that relevant security tasks are actually performed in accordance with documented policies and operating procedures.'],
    ['12.5.2','For an entity other than a service provider, what is the maximum routine interval between confirmations of PCI DSS scope?','12 months',['3 months','6 months','24 months'],'At least annually and after significant changes, the entity must document and confirm its PCI DSS scope. Maintaining the system-component inventory itself is a separate requirement.'],
    ['12.5.2.1','For service providers, what is the maximum routine interval for documenting and confirming PCI DSS scope?','6 months',['3 months','9 months','12 months'],'Service providers must confirm and document the scope at least every six months and after significant changes.'],
    ['12.6.2','What is the maximum interval for reviewing the security awareness program?','12 months',['3 months','6 months','24 months'],'The program must be reviewed at least annually and revised as necessary to address emerging threats and improve its effectiveness.'],
    ['12.6.3','After initial security awareness training at hire, what is the maximum regular interval between personnel training sessions?','12 months',['3 months','6 months','24 months'],'Applicable personnel must be trained when hired and at least once every year thereafter.'],
    ['12.6.3','What is the maximum interval between personnel acknowledgments that they have read and understood the information security policies and procedures?','12 months',['3 months','6 months','24 months'],'The acknowledgment is required at least annually, in addition to the applicable awareness training.'],
    ['12.8.4','What is the maximum interval for monitoring the PCI DSS compliance status of third-party service providers (TPSPs)?','12 months',['3 months','6 months','24 months'],'The organization must monitor TPSP compliance status at least annually. The allocation of responsibilities between the organization and TPSP is a separate control.'],
    ['12.10.2','What is the maximum routine interval for reviewing and testing the incident response plan?','12 months',['3 months','6 months','24 months'],'Review and test the incident response plan at least annually and update it when needed. Training frequency for incident responders is addressed separately.'],
    ['A1.1.4','For a multi-tenant service provider, what is the maximum interval for penetration testing to confirm the effectiveness of logical separation between customers?','6 months',['3 months','9 months','12 months'],'Multi-tenant service providers must verify the effectiveness of their logical separation controls through penetration testing at least every six months.']
  ];
  const $ = id => document.getElementById(id);
  const shuffle = array => {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  };
  let order, index, score, answered;
  function render() {
    answered = false;
    const [req, prompt, correct, alternatives, explanation] = order[index];
    $('progress-label').textContent = 'Question ' + (index+1) + ' of ' + order.length;
    $('progress').max = order.length;
    $('progress').value = index;
    $('score').textContent = 'Score: ' + score + ' / ' + index;
    $('question').textContent = prompt;
    $('options').replaceChildren();
    $('feedback').hidden = true;
    $('next').hidden = false;
    $('next').disabled = false;
    if ($('next-hint')) $('next-hint').hidden = false;
    $('next').textContent = index === order.length-1 ? 'View results' : 'Next question';
    const options = shuffle([correct, ...alternatives]);
    options.forEach((choice, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'choice';
      const letter = document.createElement('span'); letter.className = 'letter'; letter.textContent = 'ABCD'[i];
      const label = document.createElement('span'); label.textContent = choice;
      button.append(letter,label);
      button.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const isCorrect = choice === correct;
        if (isCorrect) score++;
        Array.from($('options').children).forEach((option, j) => {
          option.disabled = true;
          if (options[j] === correct) {
            option.classList.add('choice-correct');
            option.append(Object.assign(document.createElement('span'),{className:'choice-mark',textContent:'Correct'}));
          } else if (j === i) {
            option.classList.add('choice-incorrect');
            option.append(Object.assign(document.createElement('span'),{className:'choice-mark',textContent:'Your answer'}));
          }
        });
        $('feedback').className = isCorrect ? 'feedback correct' : 'feedback incorrect';
        $('feedback-title').textContent = isCorrect ? 'Correct' : 'Incorrect';
        $('correct-answer').textContent = 'Correct answer: ' + correct;
        $('explanation').textContent = explanation;
        $('requirement').textContent = 'Refer to PCI DSS v4.0.1 · Requirement ' + req;
        document.getElementById('requirement-excerpt')?.remove();
        if (req === '10.4.1') {
          const details = document.createElement('div');
          details.id = 'requirement-excerpt';
          const quote = document.createElement('blockquote');
          quote.textContent = '“The following audit logs are reviewed at least once daily:”';
          quote.style.margin = '12px 0';
          const label = document.createElement('p');
          label.textContent = 'Covered logs — summary:';
          const list = document.createElement('ul');
          for (const text of [
            'Security-event records.',
            'Logs from components handling cardholder data (CHD) or sensitive authentication data (SAD).',
            'Logs from components essential to the environment.',
            'Logs from systems providing security services, including network protection, intrusion detection/prevention and authentication.'
          ]) {
            const item = document.createElement('li');
            item.textContent = text;
            list.append(item);
          }
          details.append(quote, label, list);
          $('requirement').after(details);
        }
        $('feedback').hidden = false;
        $('progress').value = index + 1;
        $('score').textContent = 'Score: ' + score + ' / ' + (index+1);
        $('next').hidden = false;
        $('next').disabled = false;
        if ($('next-hint')) $('next-hint').hidden = true;
        $('feedback').focus({preventScroll:true});
        const rect = $('feedback').getBoundingClientRect();
        if (rect.bottom > window.innerHeight) $('feedback').scrollIntoView({block:'nearest',behavior:'instant'});
      });
      $('options').append(button);
    });
  }
  function start() {
    order = shuffle(questions);
    const requested=new URLSearchParams(location.search).get('requirement');
    const matches=order.filter(q=>q[0]===requested);
    if(matches.length)order=[...matches,...order.filter(q=>q[0]!==requested)];
    index = 0; score = 0;
    $('results').hidden = true; $('quiz').hidden = false;
    render();
  }
  $('next').addEventListener('click', () => {
    // Unanswered questions may be skipped and earn zero points.
    if (++index < order.length) {
      render(); $('question').focus();
    } else {
      $('quiz').hidden = true; $('results').hidden = false;
      $('result-score').textContent = score + ' / ' + order.length;
      $('result-percentage').textContent = Math.round(score / order.length * 100) + '% correct';
      $('result-heading').focus();
    }
  });
  $('retry').addEventListener('click', () => { start(); $('question').focus(); });
  start();
})();
