import React from 'react';

const DonationSummary = ({ donations, totalRaised, goal }) => {
    const progress = goal ? (totalRaised / goal) * 100 : 0;

    return (
        <div className="donation-summary">
            <div className="progress-section">
                <h3>Fundraising Progress</h3>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                </div>
                <p>${totalRaised} raised of ${goal} goal ({progress.toFixed(1)}%)</p>
            </div>

            <div className="recent-donations">
                <h4>Recent Donations</h4>
                {donations && donations.map((donation) => (
                    <div key={donation.id} className="donation-item">
                        <span>{donation.donorName}</span>
                        <span>${donation.amount}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DonationSummary;