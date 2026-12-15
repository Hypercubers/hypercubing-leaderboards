import Header from "@/components/header"
import { Link } from "react-router-dom"

function PrivacyPolicy() {
    return <>
        <Header PageTitle="Privacy Policy" hideSubmit/>
        <title>{`Privacy Policy - Hypercubing Leaderboards`}</title>

        <div className="*:py-2">
            <p>
                This page explains how we collect and use your information. By creating an account, you agree to this policy.
            </p>
            <h2>What user data do we collect?</h2>

            <p>
                Some user data is <b>public</b>. This is visible to anyone visiting the leaderboards website.
            </p>
            <p>
                Some user data is <b>not public</b>. This data is visible only to leaderboard moderators and may be visible to the user themself.
            </p>

            <h3>Contact info</h3>
            <p>
                If you make an account, we will collect the email address or ID of the Discord account you use to create an account.
                We use these to allow logging into your account after creating it (by sending a one-time code to your email or Discord account), and to contact you directly regarding your submissions or updates to this privacy policy.
            </p>
            <p>
                If you want to change your email address and/or Discord account or to add a second method of authentication, please email <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a> or contact the moderators of the Hypercubing Discord server. Old email addresses and/or Discord account IDs may be stored indefinitely.
            </p>
            <p>
                Email addresses and Discord account IDs are <b>not public</b>.
            </p>
            <p>
                One-time codes are used for all authentication. We do not collect or store passwords.
            </p>

            <h3>User ID</h3>
            <p>
                When you have made an account, you will be assigned an immutable numeric <b>user ID</b> to identify you in the leaderboards (distinct from email address and Discord account ID).
            </p>
            <p>
                User IDs cannot be changed.
            </p>
            <p>
                User IDs are <b>public</b>.
            </p>

            <h3>Display name</h3>
            <p>
                After making an account but before submitting any solves, you must enter a <b>display name</b>, which is displayed publicly to identify you.
            </p>
            <p>
                You can change your display name at any time from the <Link className="link" to="/settings">user settings</Link> page.
                Old display names may be stored indefinitely.
            </p>
            <p>
                Current display names are <b>public</b>. Old display names are <b>not public</b>.
            </p>

            <h3>Solves</h3>
            <p>
                If you submit a solve to the leaderboards using the web interface, we will collect all of the following information:
            </p>

            <h4 className="text-xl">All submissions</h4>
            <ul className="list-disc pt-2 pb-2 pl-6">
                <li>solve info — which puzzle you solved, solve duration, etc.</li>
                <li>log file name and contents (if submitted)</li>
                <li>video link (if submitted)</li>
                <li>solver notes (if submitted)</li>
                <li>exact time and date of submission</li>
            </ul>
            <p>
                If you want to change this information and are unable to do so via the web interface, please email <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a> or contact the moderators of the Hypercubing Discord server.
            </p>
            <p>
                All of this information will be displayed publicly as part of the solve submission.
            </p>

            <h4 className="text-xl">All submissions</h4>
            <p>
                If you submit a "replay file" from within Hyperspeedcube, we may collect the following <em>additional</em> information as part of the replay file:
            </p>
            <ul className="list-disc pl-6">
                <li>application configuration, including keybinds, piece filters, and preset names</li>
                <li>mouse movements and keyboard inputs performed inside Hyperspeedcube for the duration of the solve, including precise timing information</li>
                <li>exact time and date of solve start & end and submission</li>
                <li>information about network latency</li>
            </ul>
            <p>
                Application configuration does not include file paths. If you discover that the application configuration includes any personal information that you did not intend to share, please email <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a> and we will work promptly to ensure it is removed. This will occur only if you have entered the information into the application yourself.
            </p>
            <p>
                All of this information will be publicly available by downloading the replay file attached to the submission. We collect this information in order to verify the speedsolve and to encourage sharing of puzzle-solving techniques.
            </p>
            <p>
                It may be possible for others to use this information, especially in aggregate across many solves, to estimate approximate location/timezone, keyboard layout, operating system, and computer hardware. We do not make an effort to infer such additional user data.
            </p>
            <p>
                If you do not want this information collected, then do not submit directly from Hyperspeedcube; instead save a "log file" (not "replay file") and submit that via the website.
            </p>

            <h2>How long is user data stored?</h2>
            <p>
                All user data is stored indefinitely. We store backups, which may be kept indefinitely.
            </p>

            <h2>How is user data shared?</h2>
            <p>
                We never share email addresses, Discord account IDs, unverified solve submissions, or deleted solve submissions.
                All other user data that we store is publicly available via the website.
                We may also create database dumps that include only publicly-available information.
                These database dumps may be shared publicly or privately.
            </p>

            <h2>Can I request my data?</h2>
            <p>
                You can request all the data we have about you via email at <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a>.
            </p>

            <h2>Can I delete my data?</h2>
            <p>
                If you want us to remove the data we store about you, please contact us via email at <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a>.
                We reserve the right to anonymize your solves instead of deleting them, particularly if we deem that they are important to the community history.
            </p>

            <h2>Claiming an existing account</h2>
            <p>
                In rare cases, we have created accounts using publicly-available information for community members who were active before the creation of these leaderboards.
                If you are one of these people and you would like to claim your existing account or delete your data, please contact us via email at <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a>.
            </p>

            <h2>Updates</h2>
            <p>
                We may update this privacy policy in the future.
                If we do, we will announce it on the Hypercubers Discord server and via email to anyone with a registered email account.
            </p>
            <p>
                This policy was last updated December 5, 2026.
            </p>

            <h2>Contact</h2>
            <p>
                If you have any questions or concerns about the privacy policy, please contact us via email at <a className="link" href="mailto:support@hypercubing.xyz">support@hypercubing.xyz</a>.
            </p>
        </div>
    </>
}

export default PrivacyPolicy
