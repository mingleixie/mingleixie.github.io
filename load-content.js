// 内容加载器 - 从JSON文件动态加载内容
document.addEventListener('DOMContentLoaded', function() {
    // 加载JSON内容数据
    fetch('content-data.json')
        .then(response => response.json())
        .then(data => {
            // 1. 更新公司信息
            updateCompanyInfo(data);
            
            // 2. 更新核心产品
            updateCoreProducts(data);
            
            // 3. 更新配套产品
            updateSupportProducts(data);
            
            // 4. 更新技术参数表格
            updateTechSpecs(data);
            
            // 5. 更新应用领域
            updateApplications(data);
            
            // 6. 更新联系信息
            updateContactInfo(data);
            
            // 7. 更新页脚信息
            updateFooterInfo(data);
            
            console.log('网站内容加载完成');
        })
        .catch(error => {
            console.error('加载内容数据失败:', error);
            // 如果加载失败，显示默认内容
            showDefaultContent();
        });
});

// 更新公司信息
function updateCompanyInfo(data) {
    const companyName = document.querySelector('.company-name');
    const companyTagline = document.querySelector('.company-tagline');
    const heroTitle = document.querySelector('.hero h1');
    
    if (companyName) companyName.textContent = data.company_info.name;
    if (companyTagline) companyTagline.textContent = data.company_info.tagline;
    if (heroTitle) heroTitle.textContent = data.company_info.name + ' - 产品中心';
}

// 更新核心产品
function updateCoreProducts(data) {
    const coreProductsContainer = document.querySelector('.core-products');
    if (!coreProductsContainer) return;
    
    // 清空现有内容（如果存在）
    coreProductsContainer.innerHTML = '';
    
    data.core_products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.alt_text}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-tags">
                    ${product.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <p>${product.description}</p>
                <p><strong>主要特性：</strong>${product.features}</p>
            </div>
        `;
        coreProductsContainer.appendChild(productCard);
    });
}

// 更新配套产品
function updateSupportProducts(data) {
    const supportProductsContainer = document.querySelector('.support-products');
    if (!supportProductsContainer || !data.support_products) return;
    
    // 清空现有内容（如果存在）
    supportProductsContainer.innerHTML = '';
    
    data.support_products.forEach(product => {
        const supportCard = document.createElement('div');
        supportCard.className = 'support-card';
        supportCard.innerHTML = `
            <div class="support-image">
                <img src="${product.image}" alt="${product.alt_text}" loading="lazy">
            </div>
            <div class="support-info">
                <h4>${product.name}</h4>
                <p>${product.description}</p>
            </div>
        `;
        supportProductsContainer.appendChild(supportCard);
    });
}

// 更新技术参数表格
function updateTechSpecs(data) {
    const specsTable = document.querySelector('.specs-table table tbody');
    if (!specsTable || !data.technical_specs) return;
    
    // 清空现有内容
    specsTable.innerHTML = '';
    
    data.technical_specs.forEach(spec => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${spec.product_type}</td>
            <td>${spec.chemical_type}</td>
            <td>${spec.appearance}</td>
            <td>${spec.main_function}</td>
            <td>${spec.applications}</td>
        `;
        specsTable.appendChild(row);
    });
}

// 更新应用领域
function updateApplications(data) {
    const applicationsContainer = document.querySelector('#applications .support-products');
    if (!applicationsContainer || !data.applications) return;
    
    // 清空现有内容
    applicationsContainer.innerHTML = '';
    
    data.applications.forEach(app => {
        const appCard = document.createElement('div');
        appCard.className = 'support-card';
        appCard.innerHTML = `
            <div class="support-info">
                <h4>${app.icon || '📦'} ${app.name}</h4>
                <p>${app.description}</p>
            </div>
        `;
        applicationsContainer.appendChild(appCard);
    });
}

// 更新联系信息
function updateContactInfo(data) {
    if (!data.contact_info) return;
    
    // 更新电话信息
    const phoneElement = document.querySelector('.contact-card:nth-child(1) p:nth-child(2)');
    if (phoneElement && data.contact_info.phone_display) {
        phoneElement.textContent = data.contact_info.phone_display;
    }
    
    const workHoursElement = document.querySelector('.contact-card:nth-child(1) p:nth-child(3)');
    if (workHoursElement && data.contact_info.work_hours) {
        workHoursElement.textContent = data.contact_info.work_hours;
    }
    
    const phoneDescElement = document.querySelector('.contact-card:nth-child(1) p:nth-child(4)');
    if (phoneDescElement && data.contact_info.phone_description) {
        phoneDescElement.textContent = data.contact_info.phone_description;
    }
    
    // 更新公司地址
    const companyAddressTitle = document.querySelector('.contact-card:nth-child(2) h3');
    if (companyAddressTitle && data.contact_info.company_address_title) {
        companyAddressTitle.textContent = data.contact_info.company_address_title;
    }
    
    const companyAddressElement = document.querySelector('.contact-card:nth-child(2) p:nth-child(2)');
    if (companyAddressElement && data.contact_info.company_address) {
        companyAddressElement.innerHTML = `
            <strong>广州鑫汇泉化工有限公司</strong><br>
            ${data.contact_info.company_address}
        `;
    }
    
    const companyAddressDescElement = document.querySelector('.contact-card:nth-child(2) p:nth-child(3)');
    if (companyAddressDescElement && data.contact_info.company_address_description) {
        companyAddressDescElement.textContent = data.contact_info.company_address_description;
    }
    
    // 更新仓储地址
    const warehouseAddressTitle = document.querySelector('.contact-card:nth-child(3) h3');
    if (warehouseAddressTitle && data.contact_info.warehouse_address_title) {
        warehouseAddressTitle.textContent = data.contact_info.warehouse_address_title;
    }
    
    const warehouseAddressElement = document.querySelector('.contact-card:nth-child(3) p:nth-child(2)');
    if (warehouseAddressElement && data.contact_info.warehouse_address) {
        warehouseAddressElement.innerHTML = `
            ${data.contact_info.warehouse_address}
        `;
    }
    
    const warehouseAddressDescElement = document.querySelector('.contact-card:nth-child(3) p:nth-child(3)');
    if (warehouseAddressDescElement && data.contact_info.warehouse_address_description) {
        warehouseAddressDescElement.textContent = data.contact_info.warehouse_address_description;
    }
}

// 更新页脚信息
function updateFooterInfo(data) {
    // 更新关于我们
    const aboutUsElement = document.querySelector('.footer-content > div:nth-child(1) p');
    if (aboutUsElement && data.footer_links && data.footer_links.about_us) {
        aboutUsElement.textContent = data.footer_links.about_us;
    }
    
    // 更新产品系列
    const productSeriesElement = document.querySelector('.footer-content > div:nth-child(2) ul');
    if (productSeriesElement && data.footer_links && data.footer_links.product_series) {
        productSeriesElement.innerHTML = data.footer_links.product_series
            .map(item => `<li>• ${item}</li>`)
            .join('');
    }
    
    // 更新快速链接
    const quickLinksElement = document.querySelector('.footer-content > div:nth-child(3) ul');
    if (quickLinksElement && data.footer_links && data.footer_links.quick_links) {
        quickLinksElement.innerHTML = data.footer_links.quick_links
            .map(link => `<li><a href="${link.anchor}" style="color: white; text-decoration: none;">${link.name}</a></li>`)
            .join('');
    }
    
    // 更新版权信息
    const copyrightElement = document.querySelector('.copyright p:first-child');
    if (copyrightElement && data.copyright) {
        copyrightElement.textContent = `© ${data.copyright.year} ${data.copyright.company} 版权所有`;
    }
    
    const updateNoteElement = document.querySelector('.copyright p:last-child');
    if (updateNoteElement && data.copyright && data.copyright.update_note) {
        updateNoteElement.textContent = data.copyright.update_note;
    }
}

// 显示默认内容（如果加载失败）
function showDefaultContent() {
    console.log('显示默认内容');
    // 这里可以添加备用内容显示逻辑
}